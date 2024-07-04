import {useStore} from "../../store/app.store";
import {useApiService} from "../../services/api.service";
import React, {useEffect, useState} from "react";
import {
    $borderRadius,
    $bottomButton,
    $grayedOut,
    $listItem,
    $listItemValue,
    $screenWithPadding,
    $textSmallGray,
} from "../../shared/styles";
import {Screen} from "../../components/Screen/Screen";
import {ListItem} from "@rneui/base";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {$buttonStyle} from "../../components";
import {palette, spacing} from "../../theme";
import {Loader} from "../../components/Loader";
import {Alert, Clipboard, Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {UserRole} from "../../types";
import {useTranslation} from "react-i18next";
import {DividerGradient} from "../../components/DividerGradient";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../theme/sizing";
import {Picker} from "@react-native-picker/picker";
import {Button as MyButton} from "../../components/Buttons/Button";
import {createRandom4DigitPinCode} from "../../utils/expirationTime";
import {UsersPinCode} from "./UsersPinCode";
import {useUserAcl} from "../../hooks/useUserAcl";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {ListItemValue} from "../../components/ListItem/ListItemValue.tsx";
import DatePicker from "react-native-date-picker";
import {minimumDate} from "../../utils/minimumDate.ts";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";


export interface IUserDetailsScreenProps {
    isNew: boolean;
    userUID: string;
}

export const UserDetailsScreen = ({route}) => {

    const params = route.params as IUserDetailsScreenProps;
    const {role} = useUserAcl();
    const {t} = useTranslation();
    const {isKeyboardOpen} = useKeyboardListener();
    const [isLoading, setIsLoading] = useState(false);
    const {
        addUserToHub,
        getUserFromHub,
        updateUserExpiration,
        updateTechExpiration,
        searchUserByEmail
    } = useApiService();

    const {selectedHubId} = useStore();


    const [displayTime, setDisplayTime] = useState('');
    const [userUID, setUserUID] = useState<string>();
    const [userEmail, setUserEmail] = useState<string>();
    const [userCode, setUserCode] = useState<number>();
    const [userRole, setUserRole] = useState(UserRole.Operator);
    const [disableRole, setDisableRole] = useState(false);
    const [openDatePicker, setOpenDatePicker] = useState(false);
    const [userExpiration, setUserExpiration] = useState<any>(''); // don't set expiration !!!
    const [isEnabled, setIsEnabled] = useState(false);
    const handleLongPress = async () => {
        if (!userUID) {
            const text = await Clipboard.getString();
            // setUserUID(text);
            setUserEmail(text);
        }
    };

    const handleConfirmDate = async (value: Date) => {
        const d = new Date(value);
        setUserExpiration(d.getTime());
        setOpenDatePicker(false);
    };


    useEffect(() => {
        if (userUID) {
            // searchByEmail()
        }
    }, [userUID]);

    const searchByEmail = (email) => searchUserByEmail(email).then(res => res).catch(err => console.log('searchUserByEmail err', err));

    const handleCancelDate = () => {
        if (!displayTime) {
            setUserExpiration(0);
        }
        setOpenDatePicker(false)
    };

    const getSelectedUser = async (selectedUID: string) => {
        setIsLoading(true);
        try {
            if (selectedUID === 'Installer') {
                selectedUID = UserRole.Technician;
            }
            if (!params?.isNew) {
                const res = await getUserFromHub(selectedHubId, selectedUID);
                if (res) {
                    if (!res?.code) {
                        setUserRole(UserRole.Technician);
                    }
                    if (res?.expirationTime) {
                        setUserExpiration(res?.expirationTime);
                    }
                }
            }
        } catch (e) {
            console.log('UserDetails -> getSelectedUser', e);
        }
        setIsLoading(false);
    };

    useEffect(() => {
        if (userUID === "Installer") {
            setDisableRole(true);
        }
    }, [userUID]);


    useEffect(() => {
        // if (role) {
        //     setUserRole(role);
        // }
    }, [role]);

    useEffect(() => {
        const selectedUID = params?.userUID;
        if (!!selectedUID && selectedHubId) {
            setUserUID(selectedUID);
            getSelectedUser(selectedUID);
        }
    }, [params, selectedHubId]);

    const handleExpirationTimePress = () => {
        // updateAccess(selectedHubId, {code, expirationTime, role});
        setOpenDatePicker(true);
        if (!displayTime) {
            setUserExpiration(new Date(Date.now()))
        }
    }

    const changeExpiration = async (value: string) => {
        if (value.length === 4) {
            setIsLoading(true);
            if (!userRole) {
                await updateTechExpiration(selectedHubId, +value);
            } else {
                await updateUserExpiration(selectedHubId, userUID, +value);
            }
            setIsLoading(false);
            Alert.alert('', t('userHasBeenUpdated'))
        }
    }

    const handleEnableUser = async (value: boolean) => {
        if (!userUID) {
            return;
        }
        setIsLoading(true);
        let expiredDate = null;
        if (!value) {
            expiredDate = Date.now() / 60;
        } else {
            expiredDate = Date.now() + 2000000;
        }
        setUserExpiration(expiredDate);
        if (!userRole && userUID) {
            await updateTechExpiration(selectedHubId, +expiredDate);
        } else {
            await updateUserExpiration(selectedHubId, userUID, +expiredDate);
        }
        setIsLoading(false);
    }
    const handleSave = async () => {
        let found = null;
        try {
            setIsLoading(true);
            const code = createRandom4DigitPinCode();
            found = await searchByEmail(userEmail?.trim());
            console.log('found', found);
            if (!found) {
                Alert.alert(t('wrongEmailAddress'), userEmail?.trim());
                return;
            }
            setUserUID(found.uid);
            setUserEmail(found.email);
            await addUserToHub(selectedHubId, userRole, found.uid, code);
            await changeExpiration(userExpiration);
        } catch (err) {
            Alert.alert('failedToAddUser');
        } finally {
            setIsLoading(false);
            if (found && params.isNew) {
                Alert.alert('', t('userHasBeenAdded'));
            }
            if (found && !params.isNew) {
                Alert.alert('', t('userHasBeenUpdated'));
            }
        }
    }

    const showEmail = !!userEmail || params?.isNew;

    const handleEmailChange = (value) => setUserEmail(value);

    useEffect(() => {
        if (userExpiration) {
            setOpenDatePicker(false);
            setDisplayTime(new Date(userExpiration).toLocaleString());
        }
    }, [userExpiration]);

    useEffect(() => {
        const value = userUID && (!displayTime || new Date(userExpiration) > new Date());
        if (!params.isNew) {
            setIsEnabled(value);
        }
    }, [userUID, displayTime, userExpiration]);


    if (isLoading) {
        return <Loader/>
    }

    return (<Screen style={$screenWithPadding}>

        {userUID && <ListItem containerStyle={$listItem}>
            <Icon type={IconType.Feather} name={'hash'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={'userUID'}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity
                onLongPress={handleLongPress} style={$userUID}>
                {userUID && <Text numberOfLines={1}
                                  lineBreakMode='tail'
                                  style={[$listItemValue, {right: 100, width: 200}]}>{userUID}</Text>}
                {!userUID && <Text numberOfLines={1}
                                   style={[$textSmallGray, {
                                       width: 160,
                                       right: 60
                                   }]}>{t('pastFromClipboard')}</Text>}
            </TouchableOpacity>
        </ListItem>}
        {userUID && <DividerGradient/>}

        {showEmail && <ListItem containerStyle={$listItem}>
            {<ListItemInput maxLength={50}
                            inputStyle={{width: 230, right: 10}}
                            placeholder={'enterUserEmail'}
                            value={userEmail}
                            onChange={value => handleEmailChange(value)}
                            title={'email'}/>}
        </ListItem>}
        {showEmail && <DividerGradient/>}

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
            <Picker mode={'dialog'}
                    enabled={!params?.isNew || !disableRole}
                    style={[$picker, (disableRole || !params?.isNew) && $grayedOut]} selectedValue={userRole}
                    onValueChange={(itemValue) => setUserRole(itemValue)}>
                {role === UserRole.Owner && <Picker.Item enabled={false}
                                                         style={userRole === UserRole.Technician ? $selectedPicker : $pickerItem}
                                                         label={t(UserRole.Technician)}
                                                         value={UserRole.Technician}/>}
                <Picker.Item style={userRole === UserRole.Owner ? $selectedPicker : $pickerItem}
                             label={t(UserRole.Owner)} value={UserRole.Owner}/>
                <Picker.Item style={userRole === UserRole.Operator ? $selectedPicker : $pickerItem}
                             label={t(UserRole.Operator)} value={UserRole.Operator}/>
            </Picker>
        </ListItem>
        <DividerGradient/>

        <UsersPinCode userUID={userUID} userCode={userCode} userRole={userRole} showCode={!!userUID}/>


        {!params?.isNew && <ListItem containerStyle={$listItem} topDivider={false}>
            <SimpleLineIcon name={'clock'} color={palette.green} size={IconSize.ListItem}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={'expiration'}/></ListItem.Title>
            </ListItem.Content>
            <TouchableOpacity
                disabled={!params?.isNew}
                onPress={handleExpirationTimePress}>
                <ListItem.Title><ListItemValue
                    disabled={role === UserRole.Technician}
                    style={$listItemValue}
                    value={displayTime || t('nonExpiring')}/></ListItem.Title>
            </TouchableOpacity>
            {/*<SimpleLineIcon name={'lock'}*/}
            {/*                color={role === UserRole.Technician ? palette.gray3 : palette.white}*/}
            {/*                size={IconSize.ListItem}/>*/}
        </ListItem>}
        {!params?.isNew && <DividerGradient/>}

        <DatePicker
            modal
            title={t('expirationTime')}
            mode={'datetime'}
            minimumDate={minimumDate()}
            open={openDatePicker}
            is24hourSource={'device'}
            date={userExpiration ? new Date(userExpiration) : new Date()}
            onConfirm={(value) => handleConfirmDate(value)}
            onCancel={handleCancelDate}
        />
        {!params?.isNew && <DividerGradient/>}

        {!params?.isNew && <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <SwitchRow
                labelText={'enable'} showExclamation={false}
                isEnabled={isEnabled}
                onValueChange={value => handleEnableUser(value)}/>
        </ListItem>}
        {!params?.isNew && <DividerGradient/>}

        <View style={isKeyboardOpen ? {} : $bottomButton}>
            <MyButton
                style={$buttonStyle}
                disabled={!userEmail || !userRole}
                title={!!userUID ? 'update' : 'save'}
                onPress={handleSave}/>
        </View>

    </Screen>)

}


const $picker: TextStyle = {
    paddingHorizontal: 0,
    marginHorizontal: 0,
    marginVertical: 0,
    paddingVertical: 0,
    maxHeight: 30,
    left: 20,
    width: 155,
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

const $generateButton: ViewStyle = {
    backgroundColor: palette.black,
    flex: 1,
}

