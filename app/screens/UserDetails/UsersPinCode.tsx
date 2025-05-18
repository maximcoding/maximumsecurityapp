import {ListItem} from "@rneui/base";
import {$borderRadius, $disabled, $listItem, $textSmallGray} from "../../shared/styles";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../theme/sizing";
import {palette, spacing} from "../../theme";
import {Alert, Clipboard, Share, Text, TouchableOpacity, View, ViewStyle} from "react-native";
import {DividerGradient} from "../../components/DividerGradient";
import React, {useEffect, useState} from "react";
import {createRandom4DigitPinCode} from "../../utils/expirationTime";
import {useAndroidToast} from "../../hooks/useAndroidToast";
import {useTranslation} from "react-i18next";
import {UserRole} from "../../types";
import {Loader} from "../../components/Loader.tsx";
import {useApiService} from "../../services/api.service.ts";
import {useStore} from "../../store/app.store.ts";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";


export interface IHubPinCode {
    autoSave?: boolean;
    userCode: number;
    userUID: string;
    userRole: UserRole;
    showCode: boolean;
    disabled?: boolean
    expirationTime: any,
    onChange?: (value: string) => void;
}

export const UsersPinCode = ({
                                 userUID,
                                 userCode,
                                 userRole,
                                 expirationTime,
                                 showCode,
                                 autoSave,
                                 onChange,
                                 disabled
                             }: IHubPinCode) => {

    const {addUserToHub, updateTechCode, updateUserCode, changeUserAccess} = useApiService();
    const [isLoading, setIsLoading] = useState(false);
    const {selectedHubId} = useStore();
    const {showToast} = useAndroidToast();
    const {t} = useTranslation();
    const [code, setUserCode] = useState<any>(userCode);

    const handleGenerateCode = () => {
        if (userCode) {
            const copyToClipboard = () => {
                Clipboard.setString(userCode?.toString());
            };
            copyToClipboard();
            showToast('picCodeCopied')
        } else {
            generateCode();
        }
    }

    const handleShareButton = async () => {
        try {
            const result = await Share.share({
                title: t('sharePinCode'),
                message: userCode?.toString()
            });
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    // shared with activity type of result.activityType
                } else {
                    // shared
                }
            } else if (result.action === Share.dismissedAction) {
                // dismissed
            }
        } catch (error: any) {
            Alert.alert(error.message);
        }
    }

    const generateCode = async () => {
        try {
            setIsLoading(true);
            const code = createRandom4DigitPinCode();
            setUserCode(code);
            await addUserToHub(selectedHubId, userRole, userUID, code);
        } catch (err) {
            Alert.alert('failedToUpdate');
        } finally {
            setIsLoading(false);
            Alert.alert('', t('userHasBeenUpdated'));
        }
    }

    const changeUserCode = async (value: string) => {
        setUserCode(value);
        onChange && onChange(value);
        if (value.length === 4 && autoSave) {
            try {
                console.log('changeUserCode : ', selectedHubId, userUID, userRole, value, expirationTime);
                const res = await changeUserAccess(selectedHubId, userUID, userRole,  +value, expirationTime);
                console.log('changeUserAccess response', res);
                switch (userRole) {
                    case UserRole.Technician:
                        // await changeUserAccess(selectedHubId, code, userRole, userUID, expirationTime);
                        // await updateTechCode(selectedHubId, userUid, +value);
                        break;
                    case UserRole.Owner:
                        // await changeUserAccess(selectedHubId, code, userRole, userUID, expirationTime);
                        // await updateUserCode(userUid, selectedHubId, +value);
                        break;
                }
            } catch (e) {
                Alert.alert('', e.message)
                setUserCode(userCode);
            }
            showToast(t('userHasBeenUpdated'))
        }
    }

    useEffect(() => {
        if (userCode) {
            setUserCode(userCode);
        }
    }, [userCode]);


    if (isLoading) {
        return <Loader/>
    }

    const showGeneratePinCode = () => {
        return <ListItem containerStyle={$listItem} topDivider={false}>
            <Icon
                type={IconType.Feather}
                name={'lock'}
                size={IconSize.Button}
                color={palette.white}
            />
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={'pinCodeLow'}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity
                onLongPress={handleGenerateCode}
                style={$generateButton}>
                <Text style={$textSmallGray}>{t('pressToGenerate')}</Text>
            </TouchableOpacity>
        </ListItem>
    }
    return (<View>

        {<ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <Icon style={{width: 20}} type={IconType.Feather} name={'lock'} size={IconSize.Button}
                  color={palette.white}/>
            <ListItem.Content>
                <ListItemInput keyboardType={'numeric'}
                               value={showCode ? code + "" : '****'}
                               inputStyle={disabled ? {
                                   ...$disabled,
                                   paddingVertical: spacing.md,
                                   width: 60
                               } : {paddingVertical: spacing.md, width: 60}}
                               maxLength={4}
                               isEditable={!disabled}
                               disabled={disabled}
                               onChange={changeUserCode}
                               title={'pinCodeLow'}/>
            </ListItem.Content>
        </ListItem>}
        <DividerGradient/>
    </View>)
}

const $reGenerateButton: ViewStyle = {
    backgroundColor: palette.black,
    borderColor: palette.gray4,
    borderRadius: $borderRadius,
    borderWidth: 1,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xxs
}

const $sharedButton: ViewStyle = {
    position: 'absolute',
    right: 10
}

const $generateButton: ViewStyle = {
    backgroundColor: palette.black,
    flex: 1,
}

const $reGenerateListItem: ViewStyle = {
    ...$listItem,
    flexDirection: 'row',
    justifyContent: 'flex-end',
}
