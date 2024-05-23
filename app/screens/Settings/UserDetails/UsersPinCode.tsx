import {ListItem} from "@rneui/base";
import {$borderRadius, $listItem, $textSmallGray} from "../../../shared/styles";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../../theme/sizing";
import {palette, spacing} from "../../../theme";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {ListItemValueButton} from "../../../components/ListItem/ListItemValueButton";
import {Alert, Share, Text, TouchableOpacity, View, ViewStyle} from "react-native";
import {DividerGradient} from "../../../components/DividerGradient";
import React, {useEffect, useState} from "react";
import Clipboard from "@react-native-clipboard/clipboard";
import {createRandom4DigitPinCode} from "../../../utils/expirationTime";
import {useAndroidToast} from "../../../hooks/useAndroidToast";
import {useTranslation} from "react-i18next";
import {useUserAcl} from "../../../hooks/useUserAcl";
import {UserRole} from "../../../types";


export interface IHubPinCode {
    userCode: number;
}

export const UsersPinCode = ({userCode}) => {

    const {showToast} = useAndroidToast();
    const {t} = useTranslation();
    const [code, setUserCode] = useState<number>();
    const {role} = useUserAcl();
    const [showPinCode, setShowPinCode] = useState(false);
    const handleGenerateCode = () => {
        if (userCode) {
            const copyToClipboard = () => {
                Clipboard.setString(userCode?.toString());
            };
            copyToClipboard();
            showToast('picCodeCopied')
        } else {
            handleRegenerate();
        }
    }

    const handleRegenerate = () => {
        const code = createRandom4DigitPinCode();
        setUserCode(code);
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

    useEffect(() => {
        if (role === UserRole.Owner) {
            setShowPinCode(true);
        }
    }, [role]);

    if (!showPinCode) {
        return <></>
    }

    return (<View>
        <ListItem containerStyle={$listItem} topDivider={false}>
            <Icon
                type={IconType.Feather}
                name={'lock'}
                size={IconSize.Button}
                color={palette.white}
            />
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={'pinCodeLow'}/></ListItem.Title>
            </ListItem.Content>
            {userCode && <ListItemValueButton color={palette.orange}
                                              style={$sharedButton}
                                              title={userCode?.toString()}
                                              iconName={'share-alt'}
                                              onPress={handleShareButton}/>}
            {!userCode && <TouchableOpacity
                onLongPress={handleGenerateCode}
                style={$generateButton}>
                <Text style={$textSmallGray}>{t('pressToGenerate')}</Text>
            </TouchableOpacity>}
        </ListItem>
        <DividerGradient/>
        {userCode && <ListItem containerStyle={$reGenerateListItem} topDivider={false}>
            {userCode && <TouchableOpacity
                onLongPress={handleRegenerate}
                style={$reGenerateButton}>
                <Text style={$textSmallGray}>{t('pressToReGenerate')}</Text>
            </TouchableOpacity>}
        </ListItem>}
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