import {useStore} from "../../store/app.store";
import {useApiService} from "../../services/api.service";
import React, {FC, useCallback, useEffect, useLayoutEffect, useState} from "react";
import {
    $borderRadius,
    $disabled,
    $listItem,
    $listItemValue,
    $screenPadding,
    $screenWithPadding,
    $text,
    $textSmall,
    $textSmallGray,
    $textSmallWhite, $textWhite,
} from "../../shared/styles";
import {ListItem} from "@rneui/base";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {IconSvg} from "../../components";
import {fontSize, palette, spacing} from "../../theme";
import {Loader} from "../../components/Loader";
import {Alert, Clipboard, FlatList, Linking, Modal, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {UserRole} from "../../types";
import {useTranslation} from "react-i18next";
import {DividerGradient} from "../../components/DividerGradient";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../theme/sizing";
import {createRandom4DigitPinCode, getISOTimeString} from "../../utils/expirationTime";
import {UsersPinCode} from "./UsersPinCode";
import {useUserAcl} from "../../hooks/useUserAcl";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {ListItemValue} from "../../components/ListItem/ListItemValue.tsx";
import DatePicker from "react-native-date-picker";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import {Avatar} from "../../components/Avatar/Avatar.tsx";
import {ScrollView} from 'react-native-gesture-handler';
import {IconName, ImageSvg} from "../../assets";
import formatPhoneNumber from "../../utils/formatPhone.ts";
import {useAndroidToast} from "../../hooks/useAndroidToast.tsx";


export interface IUserDetailsScreenProps {
    isNew: boolean;
    user: any;
}


export const UserDetailsScreen = ({route, navigation}) => {

    const params = route.params as IUserDetailsScreenProps;

    const {role} = useUserAcl();
    const {t} = useTranslation();
    const {isKeyboardOpen} = useKeyboardListener();
    const {
        addUserToHub,
        getUserFromHub,
        updateUserExpiration,
        updateTechExpiration,
        changeUserAccess,
        searchUserByEmail,
        downloadImage,
        saveUserName,
        getUserName,
    } = useApiService();

    const {selectedHubId, uid, addToCacheImage, getCachedImage, deviceUsers} = useStore();

    const {showToast} = useAndroidToast();

    const [displayTime, setDisplayTime] = useState('');

    const [userDetails, setUserDetails] = useState(route?.params?.user);

    const [userPhone, setUserPhone] = useState<string>(formatPhoneNumber(route?.params?.user?.phone));
    const [isUnverified, setIsUnverified] = useState<boolean>(!route?.params?.user?.phoneVerified);
    const [username, setUsername] = useState<string>(params?.user?.name);
    const [userEmail, setUserEmail] = useState<string>(params?.user?.email);
    const [firstName, setFirstName] = useState<string>(params?.user?.firstName);
    const [lastName, setLastName] = useState<string>(params?.user?.lastName);
    const [userUID, setUserUID] = useState<string>(params?.user?.uid);
    const [userImage, setUserImage] = useState<string>();
    const [userCode, setUserCode] = useState<number>(params?.user?.deviceInfo?.code || '');
    const [userRole, setUserRole] = useState<UserRole>(params?.user?.role);
    const [userExpiration, setUserExpiration] = useState<any>(''); // don't set expiration !!!
    const [isModalVisible, setModalVisible] = useState(false);
    const [isDirty, setIsDirty] = useState(false);
    const [userAccess, setUserAccess] = useState();
    const [isEnabled, setIsEnabled] = useState(params?.isNew);
    const [isNewUser, setIsNewUser] = useState(params?.isNew);
    const [isLoading, setIsLoading] = useState(false);

    const [isEditable, setIsEditable] = useState(false);
    const [isPinCodeVisible, setIsPinCodeVisible] = useState(false);
    const [canChangeAccessSettings, setCanChangeAccessSettings] = useState(false);
    const [canChangeRole, setCanChangeRole] = useState(false);
    const [canChangeExpiration, setCanChangeExpiration] = useState(false);

    const [openDatePicker, setOpenDatePicker] = useState(false);
    const [datePickerDate, setDatePickerDate] = useState(new Date());
    const minimumDate = new Date(); // ensure this isn't recreated on every render unnecessarily

    const isTechnician = (!userRole || userRole === UserRole.Technician) && userUID;
    const sendEmail = () => {
        const email = 'example@example.com';
        const subject = 'Hello!';
        const body = 'I wanted to reach out to you regarding...';
        const emailUrl = `mailto:${userEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        Linking.openURL(emailUrl).catch(err =>
            Alert.alert('Error', 'An error occurred while trying to send the email', err?.message)
        );
    };
    const makeCall = () => {
        Linking.openURL(`tel:${userDetails?.phone}`)
            .catch(err => Alert.alert('Error', 'An error occurred while trying to make the call', err?.message));
    };
    const markAsDirty = () => setIsDirty(true);
    const hideModal = () => setModalVisible(false);
    const getUserImage = async (userUID: string) => await downloadImage(`images/users/${userUID}`);
    const searchByEmail = async (selectedHubId: string, text: string) => await searchUserByEmail(selectedHubId, text);

    const loadUsername = async (uid, hubId, userUID) => {
        const res = await getUserName(uid, hubId, userUID)
        if (res) {
            setUsername(res.username);
        }
    }
    const updateUserExp = async (userUID: string, userExpiration: any, code: number) => {
        try {
            const expirationTime = userExpiration ? getISOTimeString(userExpiration) : 0;
            switch (userRole) {
                case UserRole.Technician:
                    await updateTechExpiration(selectedHubId, +userExpiration);
                    break
                case UserRole.Owner:
                case UserRole.Operator:
                default:
                    await updateUserExpiration(selectedHubId, userUID, +expirationTime);
            }
        } catch (e) {
            console.log('saveExpiration err :', e);
        }
    }
    const loadUserAccess = async (selectedUID: string, newUser?: boolean) => {
        try {
            if (newUser) {
                return;
            }
            setIsLoading(true);
            const res = await getUserFromHub(selectedHubId, selectedUID);
            if (res) {
                setUserAccess(res);
                setUserRole(res.role);
                setUserCode(res?.code);
                const normalExpiration = new Date(res?.expirationTime) > new Date();
                const noExpiration = res?.expirationTime === 0;
                setIsEnabled(normalExpiration || noExpiration);
                if (res?.expirationTime) {
                    setUserExpiration(res?.expirationTime);
                    setDatePickerDate(new Date(res?.expirationTime));
                }
            }
        } catch (e) {
            console.log('getUserAccess err: ', e);
        }
        setIsLoading(false);
    };

    const handleLongPress = async () => {
        markAsDirty();
        if (!userUID) {
            const text = await Clipboard.getString();
            // setUserUID(text);
            setUserEmail(text);
        }
    };
    const handleConfirmDate = async (value: Date) => {
        setDatePickerDate(value);
        markAsDirty();
        setUserExpiration(value.getTime());
        setOpenDatePicker(false);
    };
    const handleCancelDate = () => {
        markAsDirty();
        if (!displayTime) {
            setUserExpiration(0);
        }
        setOpenDatePicker(false)
    };
    const handleExpirationTimePress = () => {
        if (!isEditable) {
            return
        }
        markAsDirty();
        setOpenDatePicker(true);
        if (!displayTime) {
            setUserExpiration(new Date(Date.now()))
        }
    }
    const handleCodeChange = (value: string) => {
        markAsDirty();
        setUserCode(+value);
    }
    const handleEnable = async (value: boolean) => {
        let expiredDate = null;
        if (value) {
            expiredDate = Date.now() + 2000000;
        } else {
            expiredDate = Date.now() / 60;
        }
        markAsDirty();
        setIsEnabled(value);
        setUserExpiration(Math.round(expiredDate));
    }

    const handleEmailChange = (value: string) => {
        markAsDirty();
        setUserEmail(value);
    }
    const handleNameChange = (value) => {
        markAsDirty();
        setUsername(value);
    }

    const handleSave = async (userRole: UserRole, userExpiration, userCode) => {
        let found = null;
        try {
            if (!userEmail && !isTechnician && !userCode) {
                console.log('no user data on save err: ', userEmail, userCode);
                return;
            }
            setIsLoading(true);
            if (!isTechnician) {
                const email = userEmail?.trim();
                setUserEmail(email);
                const code = createRandom4DigitPinCode();
                found = await searchByEmail(selectedHubId, email);
                if (!found) {
                    Alert.alert(t('wrongEmailAddress'), email);
                    return;
                }
                const foundUID: string = found?.uid;
                const res = await getUserFromHub(selectedHubId, foundUID);
                if (res && params.isNew) {
                    Alert.alert('', t('messages.validation.userAlreadyExist'))
                    setIsLoading(false);
                    return;
                }
                setUserUID(foundUID);
                setFirstName(found.firstName || found.displayName);
                setLastName(found.lastName);
                setUserPhone(found.phone || found.phoneNumber);
                setIsUnverified(!found.phoneVerified);
                await addUserToHub(selectedHubId, userRole, foundUID, code);
                if (username?.trim()) {
                    await saveUserName(uid, selectedHubId, foundUID, username);
                }
                console.log('selectedHubId', selectedHubId);
                console.log('userUID', selectedHubId);
                console.log('userRole', selectedHubId);
                console.log('userCode', selectedHubId);
                console.log('userExpiration', userExpiration);
                const response = await changeUserAccess(selectedHubId, userUID, userRole, userCode, userExpiration);
                console.log('changeUserAccess -> res', response);
                // wait updateUserExp(foundUID, userExpiration, userCode);
            }
            if (isNewUser) {
                showToast(t('userHasBeenAdded'))
                setIsNewUser(false);
            } else {
                showToast(t('userHasBeenUpdated'))
            }
            if (role !== UserRole.Operator) {
                setIsEnabled(true);
            }
        } catch (err) {
            setIsLoading(false);
            Alert.alert('occurred while adding user err:', err?.message);
        }
        setIsLoading(false);
        setIsDirty(false);
    }

    useEffect(() => {
        if (!userUID) {
            return;
        }
        const image = getCachedImage(userUID);
        if (image) {
            setUserImage(image);
            return;
        }
        getUserImage(userUID).then(res => {
            setUserImage(res);
            addToCacheImage(userUID, res);
        }).catch(err => console.log('getUserImage err : ', err))

    }, [userUID]);

    useEffect(() => {
        if (!!userUID && selectedHubId) {
            // TODO
            loadUserAccess(userUID);
            loadUsername(uid, selectedHubId, userUID);
            setIsEnabled(role === UserRole.Owner);
        }
    }, [selectedHubId, params, isNewUser, userUID]);

    useEffect(() => {
        if (userExpiration) {
            setOpenDatePicker(false);
            setDisplayTime(new Date(userExpiration).toLocaleString());
        }
    }, [userExpiration]);

    useLayoutEffect(() => {
        if (isDirty) {
            navigation.setOptions({
                headerRight: () => (
                    <TouchableOpacity
                        style={{padding: spacing.sm}}
                        onPress={() => handleSave(userRole, userExpiration, userCode)}>
                        <IconSvg name={IconName.Selected} color={palette.green} fillColor={palette.green}/>
                    </TouchableOpacity>
                ),
            })
        } else {
            navigation.setOptions({
                headerRight: () => <></>,
            })
        }
    }, [navigation, isDirty, userEmail, userAccess, username, userRole, userExpiration, userCode]);

    const togglePencilClick = useCallback(() => {
        setIsEditable(!isEditable);
    }, [isEditable]);

    const handleRoleChange = (role: UserRole) => {
        setUserRole(role);
        markAsDirty();
    }

    useEffect(() => {
        if (role) {
            const selfChange = userUID === uid;
            switch (role) {
                case UserRole.Operator:
                    setIsEditable(selfChange);
                    setCanChangeRole(false);
                    setCanChangeAccessSettings(selfChange);
                    setCanChangeExpiration(false);
                    setIsPinCodeVisible(selfChange);
                    break;
                case UserRole.Technician:
                    const forOper = userRole === UserRole.Operator;
                    setIsEditable(selfChange || forOper);
                    setCanChangeRole(selfChange || forOper);
                    setCanChangeAccessSettings(selfChange || forOper);
                    setCanChangeExpiration(selfChange || forOper);
                    setIsPinCodeVisible(selfChange || forOper);
                    break;
                case UserRole.Owner:
                    const forOperAndTech = [UserRole.Operator, UserRole.Technician].includes(userRole);
                    setIsEditable(selfChange || forOperAndTech);
                    setCanChangeRole(forOperAndTech);
                    setCanChangeAccessSettings(selfChange || forOperAndTech);
                    setCanChangeExpiration(selfChange || forOperAndTech);
                    setIsPinCodeVisible(selfChange || forOperAndTech);
                    break;
            }
        }
    }, [role, uid, userUID, userRole]);

    return (<ScrollView style={$screenWithPadding}>

        {isLoading && <Loader/>}
        {/*<MyButton*/}
        {/*    style={{top: 0, position: 'absolute', zIndex: 1, width: 100}}*/}
        {/*    disabled={!userEmail || !userRole}*/}
        {/*    title={!!userUID ? 'update' : 'save'}*/}
        {/*    onPress={handleSave}/>*/}
        {/*<ConfirmModal isVisible={isModalVisible} title={'partitionRemoval'}*/}
        {/*              onConfirm={handleEnableUser}*/}
        {/*              onDismiss={hideModal}>*/}

        {/*    <Text style={styles.areYouSureTextStyle}>{t('areYouSure')}*/}
        {/*        <Text style={styles.disableItemStyle}> {userEmail}<Text> ? </Text></Text>*/}
        {/*    </Text>*/}

        {/*</ConfirmModal>*/}

        <View style={[styles.avatarContainer, {opacity: userImage ? 1 : 0.1}]}>
            <View style={styles.avatarInnerContainer}>
                {userImage && <Avatar disableUpload={true}
                                      userUrl={userImage}
                                      placeholderTop={-26}
                                      placeholderHeight={195}
                                      placeholderWidth={195}
                                      style={styles.avatar}/>}
                {!userImage && <ImageSvg.Brand style={{alignSelf: 'center', top: 40}}/>}
            </View>
        </View>


        {!isTechnician && <ListItem containerStyle={[styles.inputContainer]} topDivider={false}>
            <Icon type={IconType.Feather} name={'user'} size={IconSize.Button} color={palette.white}
                  style={{paddingBottom: 2}}/>
            <ListItem.Content>
                <ListItemInput maxLength={20}
                               disabled={!isEditable}
                               placeholder={'enterNickname'}
                               value={username}
                               onChange={value => handleNameChange(value)}
                               title={''}/>
            </ListItem.Content>
        </ListItem>}
        {!isTechnician && <DividerGradient/>}

        {/*{!isNewUser && !isTechnician && <ListItem containerStyle={styles.inputContainer} disabled={true}>*/}
        {/*    <Icon type={IconType.Feather} name={'user'} size={IconSize.Button} color={palette.white}/>*/}
        {/*    <ListItem.Content>*/}
        {/*        <ListItemInput maxLength={50}*/}
        {/*                       isEditable={false}*/}
        {/*                       disabled={true}*/}
        {/*                       inputStyle={styles.input}*/}
        {/*                       placeholder={'missingFirstname'}*/}
        {/*                       value={firstName}*/}
        {/*                       title={''}/>*/}
        {/*    </ListItem.Content>*/}
        {/*</ListItem>}*/}
        {/*{!isNewUser && !isTechnician && <DividerGradient/>}*/}

        {/*{!isNewUser && !isTechnician && <ListItem containerStyle={styles.inputContainer} disabled={true}>*/}
        {/*    <Icon type={IconType.Feather} name={'user'} size={IconSize.Button} color={palette.white}/>*/}
        {/*    <ListItem.Content>*/}
        {/*        <ListItemInput maxLength={50}*/}
        {/*                       isEditable={false}*/}
        {/*                       disabled={true}*/}
        {/*                       inputStyle={styles.input}*/}
        {/*                       placeholder={'missingLastname'}*/}
        {/*                       value={lastName}*/}
        {/*                       title={''}/>*/}
        {/*    </ListItem.Content>*/}
        {/*</ListItem>}*/}
        {/*{!isNewUser && !isTechnician && <DividerGradient/>}*/}

        {!isTechnician && <ListItem containerStyle={styles.inputContainer}>
            <Icon type={IconType.Feather} name={'mail'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content>
                <ListItemInput maxLength={50}
                               keyboardType={'email-address'}
                               inputStyle={styles.input}
                               placeholder={'enterEmail'}
                               value={userEmail}
                               onChange={value => handleEmailChange(value)}
                               title={''}/>
            </ListItem.Content>
        </ListItem>}
        {!isTechnician && <DividerGradient/>}


        {userPhone && <ListItem containerStyle={styles.uidRow} topDivider={false}>
            <Icon type={IconType.Feather} name={'phone'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content style={styles.phoneContainer}>
                <TouchableOpacity onLongPress={makeCall} style={styles.phonePress}>
                    <ListItem.Title style={styles.phone} numberOfLines={1}>
                        <ListItemValue style={{fontSize: fontSize.mini}} value={userPhone}/></ListItem.Title>
                    {isUnverified && <Text style={styles.unverified}>( {t('unverified')} )</Text>}
                </TouchableOpacity>
            </ListItem.Content>
        </ListItem>}
        {userPhone && <DividerGradient/>}

        {userUID && <ListItem containerStyle={styles.uidRow} topDivider={false}>
            <Icon type={IconType.Feather} name={'hash'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content>
                <TouchableOpacity onLongPress={handleLongPress}>
                    <ListItem.Title numberOfLines={1}>
                        <ListItemValue style={{fontSize: fontSize.mini}}
                                       value={!userUID ? t('pastFromClipboard') : userUID}/>
                    </ListItem.Title>
                </TouchableOpacity>
            </ListItem.Content>
        </ListItem>}
        {userUID && <DividerGradient/>}

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <Icon type={IconType.Feather} name={isEnabled ? 'unlock' : 'lock'} size={IconSize.Button}
                  color={palette.green}/>
            <ListItem.Title style={{flex: 1}}><ListItemTitle title={t('accessSettings')}/></ListItem.Title>
            <ListItem.Content>
                <View style={styles.enabledContainer}>
                    {<Text style={styles.enabled}>{t(isEnabled ? 'enabled' : 'disabled')}</Text>}
                    {canChangeAccessSettings && <SwitchRow labelText={('')}
                                                           styles={[styles.switch]}
                                                           showExclamation={false}
                                                           isEnabled={isEnabled}
                                                           onValueChange={value => handleEnable(value)}/>}
                </View>
            </ListItem.Content>
        </ListItem>
        <DividerGradient/>

        <View>
            <ListItem containerStyle={[{padding: 0}, $listItem, $screenPadding]} topDivider={false}>
                <Icon type={IconType.Feather} name={'user'} size={IconSize.Button} color={palette.white}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'role'}/></ListItem.Title>
                </ListItem.Content>
                <RoleSelection userRole={userRole}
                               role={role}
                               disableRole={!isEditable || !canChangeRole}
                               onRoleChange={handleRoleChange}/>
            </ListItem>
            <DividerGradient/>
            <UsersPinCode
                onChange={handleCodeChange}
                autoSave={true}
                disabled={!canChangeAccessSettings}
                showCode={isPinCodeVisible}
                userUID={userUID}
                expirationTime={userExpiration}
                userCode={userCode}
                userRole={userRole}/>

            <ListItem containerStyle={$listItem} topDivider={false}>
                <SimpleLineIcon name={'clock'} color={palette.green} size={IconSize.ListItem}/>
                <ListItem.Title><ListItemTitle title={'expiration'}/></ListItem.Title>
                <ListItem.Content>
                    <TouchableOpacity
                        disabled={role === UserRole.Operator}
                        onPress={handleExpirationTimePress}>
                        <ListItem.Title><ListItemValue
                            disabled={!canChangeExpiration || !isEditable}
                            value={displayTime || t('nonExpiring')}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem.Content>
            </ListItem>

            <DividerGradient/>
        </View>

        <DatePicker
            modal
            title={t('expirationTime')}
            mode={'date'}
            minimumDate={minimumDate}
            open={openDatePicker}
            is24hourSource={'device'}
            date={datePickerDate}
            onConfirm={(value) => handleConfirmDate(value)}
            onCancel={handleCancelDate}
        />
        <DividerGradient/>

    </ScrollView>)

}


const styles = StyleSheet.create({
    uidContainer: {width: 120, left: 0},
    uidText: {...$listItemValue, right: 150, width: 300},
    pastFromClip: {...$textSmallGray, width: 160, right: 60},
    switch: {padding: 0, top: 0, margin: 0, left: 20, paddingVertical: spacing.xs, ...$screenPadding},
    phoneContainer: {flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', alignContent: 'center'},
    phonePress: {flexDirection: 'row', alignContent: 'center', justifyContent: 'flex-start', alignItems: 'center'},
    phone: {flexDirection: 'row', paddingRight: spacing.xs},
    enabledContainer: {flexDirection: 'row', alignItems: 'center'},
    enabled: {...$textSmallWhite, minWidth: 64, left: 20, top: 0},
    unverified: {padding: 0, ...$textSmallGray, bottom: 1},
    uidRow: {backgroundColor: palette.black, paddingVertical: 10},
    nameRow: {paddingVertical: 0, ...$listItem},
    inputContainer: {paddingVertical: 0, ...$listItem},
    input: {
        paddingTop: 2,
        top: 0,
        width: 300,
    },
    picker: {
        paddingHorizontal: 0,
        marginHorizontal: 0,
        marginVertical: 0,
        paddingVertical: 0,
        maxHeight: 30,
        left: 20,
        width: 155,
        color: palette.white,
        borderRadius: $borderRadius,
    },
    selectedPicker: {
        ...$textSmall,
        color: palette.white,
        backgroundColor: palette.black,
    },
    pickerItem: {
        ...$textSmall,
        color: palette.gray3,
        backgroundColor: palette.black,
    },
    areYouSureTextStyle: {
        ...$textSmall,
        flex: 1,
        lineHeight: 20,
        justifyContent: 'center',
        paddingTop: spacing.xs,
        fontWeight: '500'
    },
    disableItemStyle: {
        ...$textSmall,
        fontWeight: 'bold',
    },
    avatarContainer: {
        zIndex: 1,
        height: 200,
    },
    avatarInnerContainer: {paddingVertical: spacing.md},
    avatar: {
        height: 150,
        width: 150,
        alignSelf: 'center'
    },
    buttonContainer: {
        padding: spacing.sm,
        alignItems: "center",
    },
    disabledButton: {
        backgroundColor: palette.black,
    },
    selectedRoleText: {
        paddingVertical: spacing.xs,
        // width: 115,
        color: palette.white,
    },
    disabledSelectedRoleText: {
        color: palette.gray4,
    },
    modalContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    modalContent: {
        backgroundColor: palette.black,
        borderRadius: $borderRadius,
        padding: spacing.md,
        width: "80%",
    },
    listItem: {
        padding: spacing.xs,
    },
    selectedItem: {
        padding: spacing.xs,
        backgroundColor: palette.gray2,
    },
    listItemText: {
        ...$text,
        color: palette.white,
    },
    closeButton: {
        marginTop: spacing.md,
        alignItems: "center",
    },
    closeButtonText: {
        color: palette.white,
        fontSize: 16,
    },
})


const RoleSelection: FC<{
    userRole: string;
    role: string;
    disableRole: boolean;
    onRoleChange: (role: string) => void
}> = ({userRole, role, disableRole, onRoleChange}) => {
    const {t} = useTranslation();
    const [visibleList, setVisibleList] = useState(false);
    const roles = [
        {label: t("Technician"), value: UserRole.Technician, enabled: role === UserRole.Owner ? false : true},
        {label: t("Owner"), value: UserRole.Owner, enabled: true},
        {label: t("Operator"), value: UserRole.Operator, enabled: true},
    ];
    const handleRolePress = () => {
        if (!disableRole) setVisibleList(true);
    };
    const handleRoleChange = (selectedRole: string) => {
        onRoleChange(selectedRole);
        setVisibleList(false);
    };
    return (<View>
        <TouchableOpacity
            onPress={handleRolePress}
            style={[styles.buttonContainer]}
            disabled={disableRole}
        >
            <Text style={[styles.selectedRoleText, disableRole && $disabled]}>{t(userRole)}</Text>
        </TouchableOpacity>
        <Modal
            visible={visibleList}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setVisibleList(false)}
        >
            <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                    <FlatList
                        data={roles.filter((r) => r.enabled)}
                        keyExtractor={(item) => item.value}
                        renderItem={({item}) => (
                            <TouchableOpacity
                                style={item.value === userRole ? styles.selectedItem : styles.listItem}
                                onPress={() => handleRoleChange(item.value)}
                            >
                                <Text style={styles.listItemText}>{item.label}</Text>
                            </TouchableOpacity>
                        )}
                    />
                    <TouchableOpacity onPress={() => setVisibleList(false)} style={styles.closeButton}>
                        <Text style={styles.closeButtonText}>{t("Close")}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    </View>);
};

