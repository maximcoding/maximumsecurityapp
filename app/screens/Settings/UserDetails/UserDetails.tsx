import {useStore} from "../../../store/app.store";
import {useApiService} from "../../../services/api.service";
import React, {useEffect, useState} from "react";
import {
    $borderRadius,
    $bottomButton,
    $listItem,
    $listItemValue,
    $screenWithPadding,
    $textSmallGray,
} from "../../../shared/styles";
import {Screen} from "../../../components/Screen/Screen";
import {ListItem} from "@rneui/base";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {$buttonStyle} from "../../../components";
import {palette} from "../../../theme";
import {Loader} from "../../../components/Loader";
import {Alert, Text, TextStyle, TouchableOpacity, View} from "react-native";
import useKeyboardListener from "../../../hooks/useKeyboardListener";
import {UserRole} from "../../../types";
import {useTranslation} from "react-i18next";
import {DividerGradient} from "../../../components/DividerGradient";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../../theme/sizing";
import {Picker} from "@react-native-picker/picker";
import Clipboard from "@react-native-clipboard/clipboard";
import {Button as MyButton} from "../../../components/Buttons/Button";
import {createRandom4DigitPinCode} from "../../../utils/expirationTime";
import {UsersPinCode} from "./UsersPinCode";
import {useUserAcl} from "../../../hooks/useUserAcl";

export const UserDetailsScreen = ({route}) => {

    const params = route.params;
    const {role} = useUserAcl();
    const {t} = useTranslation();
    const {isKeyboardOpen} = useKeyboardListener();
    const [isLoading, setIsLoading] = useState(false);
    const {addUserToHub, getUserFromHub, getUserFromUsers} = useApiService();

    const {selectedHubId} = useStore();
    const [userUID, setUserUID] = useState<string>();
    const [userCode, setUserCode] = useState<number>();
    const [userRole, setUserRole] = useState(UserRole.Owner);
    const [userExpiration, setUserExpiration] = useState(''); // don't set expiration !!!
    const handleLongPress = async () => {
        if (!userUID) {
            const text = await Clipboard.getString();
            setUserUID(text);
        }
    };

    const getSelectedUser = async (selectedUID: string) => {
        try {
            const res = await getUserFromHub(selectedHubId, selectedUID);
            if (res) {
                setUserCode(res?.code);
                setUserRole(res?.role);
                setUserExpiration(res?.expirationTime);
            }
        } catch (e) {
            console.log('UserDetails -> getSelectedUser', e);
        }
    };

    useEffect(() => {
        const selectedUID = params?.userUID;
        if (!!selectedUID && selectedHubId) {
            setUserUID(selectedUID);
            getSelectedUser(selectedUID);
        }
    }, [params, selectedHubId]);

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
                                  style={[$listItemValue, {right: 130, width: 200}]}>{userUID}</Text>}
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
            <Picker style={$picker}
                    selectedValue={userRole}
                    onValueChange={(itemValue, itemIndex) => setUserRole(itemValue)}>
                <Picker.Item
                    style={userRole === UserRole.Owner ? $selectedPicker : $pickerItem}
                    label={t(UserRole.Owner)} value={UserRole.Owner}/>
                <Picker.Item
                    style={userRole === UserRole.Operator ? $selectedPicker : $pickerItem}
                    label={t(UserRole.Operator)} value={UserRole.Operator}/>
            </Picker>
        </ListItem>
        <DividerGradient/>

        <UsersPinCode userCode={userCode}/>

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


const $picker: TextStyle = {
    paddingHorizontal: 0,
    marginHorizontal: 0,
    marginVertical: 0,
    paddingVertical: 0,
    maxHeight: 54,
    left: 20,
    width: 150,
    color: palette.white,
    backgroundColor: palette.black,
    borderRadius: $borderRadius
};

const $userUID: TextStyle = {
    width: 120,
    left: 0,
};

const $selectedPicker: TextStyle = {
    backgroundColor: palette.black,
    color: palette.white
}

const $pickerItem: TextStyle = {
    backgroundColor: palette.black,
    color: palette.gray3
}