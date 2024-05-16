import {useStore} from "../../store/app.store";
import {useApiService} from "../../services/api.service";
import React, {useEffect, useState} from "react";
import {
    $borderRadius,
    $bottomButton,
    $listItem,
    $listItemValue,
    $screenWithPadding,
    $textSmallGray,
} from "../../shared/styles";
import {Screen} from "../../components/Screen/Screen";
import {ListItem} from "@rneui/base";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {$buttonStyle, Button, IconSvg} from "../../components";
import {palette, spacing} from "../../theme";
import {Loader} from "../../components/Loader";
import {Alert, Share, Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {UserRole} from "../../types";
import {useTranslation} from "react-i18next";
import {DividerGradient} from "../../components/DividerGradient";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../theme/sizing";
import {Picker} from "@react-native-picker/picker";
import Clipboard from "@react-native-clipboard/clipboard";
import {Button as MyButton} from "../../components/Buttons/Button";
import {createRandom4DigitPinCode} from "../../utils/expirationTime";
import {useAndroidToast} from "../../hooks/useAndroidToast";
import {ListItemValueButton} from "../../components/ListItem/ListItemValueButton";

export const UserDetailsScreen = ({route}) => {
    const params = route.params;
    const {showToast} = useAndroidToast();
    const {t} = useTranslation();
    const {isKeyboardOpen} = useKeyboardListener();
    const [isLoading, setIsLoading] = useState(false);
    const {addUserToHub, getUserFromHub, getUserFromUsers} = useApiService();
    const [userUID, setUserUID] = useState<string>();
    const [userRole, setUserRole] = useState(UserRole.Owner);
    const [userCode, setUserCode] = useState<number>();
    const [userExpiration, setUserExpiration] = useState(''); // don't set expiration !!!
    const {selectedHubId} = useStore();
    // const {getDeviceUsers} = useApiService();

    const handleLongPress = async () => {
        if (!userUID) {
            const text = await Clipboard.getString();
            setUserUID(text);
        }
    };

    useEffect(() => {
        if (!!params?.userUID) {
            setUserUID(params?.userUID);
            getUserFromHub(selectedHubId, params?.userUID).then((user: any) => {
                setUserCode(user?.code);
                setUserRole(user.role);
            });
        }
    }, [params]);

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
    const handleSave = async () => {
        try {
            setIsLoading(true);
            const code = createRandom4DigitPinCode();
            await addUserToHub(selectedHubId, userRole, userUID, code);
        } catch (err) {
            Alert.alert('failedToAddUser');
        } finally {
            setIsLoading(false);
            if (params.userUID) {
                Alert.alert('', t('userHasBeenUpdated'));
            } else {
                Alert.alert('', t('userHasBeenCreated'));
            }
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

    return (<Screen style={$screenWithPadding}>
        <ListItem containerStyle={$listItem} topDivider={false}>
            <Icon
                type={IconType.Feather}
                name={'hash'}
                size={IconSize.Button}
                color={palette.white}
            />
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={'userUID'}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity onLongPress={handleLongPress} style={$userUID}>
                {userUID && <Text numberOfLines={1}
                                  lineBreakMode='tail'
                                  style={$listItemValue}>{userUID?.slice(0, 20) + '...'}</Text>}
                {!userUID && <Text style={$textSmallGray}>{t('pastFromClipboard')}</Text>}
            </TouchableOpacity>
        </ListItem>
        <DividerGradient/>
        <ListItem containerStyle={$listItem} topDivider={false}>
            <Icon
                type={IconType.Feather}
                name={'user'}
                size={IconSize.Button}
                color={palette.white}
            />
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={'role'}/></ListItem.Title>
            </ListItem.Content>
            <Picker
                style={$picker}
                selectedValue={userRole}
                onValueChange={(itemValue, itemIndex) => setUserRole(itemValue)}>
                <Picker.Item label={t(UserRole.Owner)} value={UserRole.Owner}/>
                <Picker.Item label={t(UserRole.Operator)} value={UserRole.Operator}/>
            </Picker>
        </ListItem>
        <DividerGradient/>
        {/*<ListItem containerStyle={$listItem} topDivider={false}>*/}
        {/*<Icon*/}
        {/*    type={IconType.Feather}*/}
        {/*    name={'lock'}*/}
        {/*    size={IconSize.Button}*/}
        {/*    color={palette.white}*/}
        {/*/>*/}
        {/*<ListItem.Content>*/}
        {/*    <ListItem.Title><ListItemTitle title={'pinCodeLow'}/></ListItem.Title>*/}
        {/*</ListItem.Content>*/}
        {/*{userCode && <ListItemValueButton color={palette.orange}*/}
        {/*                                  style={$sharedButton}*/}
        {/*                                  title={userCode?.toString()}*/}
        {/*                                  iconName={'share-alt'}*/}
        {/*                                  onPress={handleShareButton}/>}*/}
        {/*{!userCode && <TouchableOpacity*/}
        {/*    onLongPress={handleGenerateCode}*/}
        {/*    style={$generateButton}>*/}
        {/*    <Text style={$textSmallGray}>{t('pressToGenerate')}</Text>*/}
        {/*</TouchableOpacity>}*/}
        {/*</ListItem>*/}
        {/*<DividerGradient/>*/}
        {/*{userCode && <ListItem containerStyle={$reGenerateListItem} topDivider={false}>*/}
        {/*    {userCode && <TouchableOpacity*/}
        {/*        onLongPress={handleRegenerate}*/}
        {/*        style={$reGenerateButton}>*/}
        {/*        <Text style={$textSmallGray}>{t('pressToReGenerate')}</Text>*/}
        {/*    </TouchableOpacity>}*/}
        {/*</ListItem>}*/}
        {isLoading && <Loader/>}
        <View style={isKeyboardOpen ? {} : $bottomButton}>
            <MyButton
                style={$buttonStyle}
                disabled={!userUID || !userRole}
                title={!!params.userUID ? 'update' : 'save'}
                onPress={handleSave}/>
        </View>
    </Screen>)

}

const $sharedButton: ViewStyle = {
    position: 'absolute',
    right: 10
}

const $generateButton: ViewStyle = {
    backgroundColor: palette.black,
    flex: 1,
}

const $reGenerateButton: ViewStyle = {
    backgroundColor: palette.black,
    borderColor: palette.gray4,
    borderRadius: $borderRadius,
    borderWidth: 1,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xxs
}

const $picker: TextStyle = {
    paddingHorizontal: 0,
    marginHorizontal: 0,
    marginVertical: 0,
    paddingVertical: 0,
    maxHeight: 54,
    left: 20,
    width: 150,
    backgroundColor: palette.black,
    borderRadius: $borderRadius
};

const $reGenerateListItem: ViewStyle = {
    ...$listItem,
    flexDirection: 'row',
    justifyContent: 'flex-end',
}

const $userUID: TextStyle = {
    width: 120,
    left: 0,
};
