import {useStore} from "../../store/app.store";
import {useApiService} from "../../services/api.service";
import React, {useEffect, useLayoutEffect, useState} from "react";
import {
    $borderRadius,
    $bottomButton,
    $grayedOut,
    $listItem,
    $listItemValue, $screenPadding,
    $screenWithPadding, $textSmall,
    $textSmallGray, $textSmallWhite, $textWhite,
} from "../../shared/styles";
import {ListItem} from "@rneui/base";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {$buttonStyle, IconSvg} from "../../components";
import {fontSize, palette, spacing} from "../../theme";
import {Loader} from "../../components/Loader";
import {Alert, Clipboard, Linking, StyleSheet, Text, TouchableOpacity, View} from "react-native";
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
import {Avatar} from "../../components/Avatar/Avatar.tsx";
import {ScrollView} from 'react-native-gesture-handler';
import {IconName} from "../../assets";
import formatPhoneNumber from "../../utils/formatPhone.ts";


export interface IUserDetailsScreenProps {
    isNew: boolean;
    user: any;
}

export const UserDetailsScreen = ({route, navigation}) => {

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
        searchUserByEmail,
        downloadImage,
        saveUserName,
        getUserName,
    } = useApiService();

    const {selectedHubId, uid, addToCacheImage, getCachedImage} = useStore();


    const [displayTime, setDisplayTime] = useState('');

    const [userDetails, setUserDetails] = useState(route.params.user);

    const [username, setUsername] = useState<string>(params.user.name);
    const [userEmail, setUserEmail] = useState<string>(params.user.email);
    const [userUID, setUserUID] = useState<string>();
    const [userImage, setUserImage] = useState<string>();
    const [userCode, setUserCode] = useState<number>(params.user.deviceInfo?.code);
    const [userRole, setUserRole] = useState(UserRole.Operator);
    const [disableRole, setDisableRole] = useState(false);
    const [openDatePicker, setOpenDatePicker] = useState(false);
    const [userExpiration, setUserExpiration] = useState<any>(''); // don't set expiration !!!
    const [isEnabled, setIsEnabled] = useState(false);
    const [isModalVisible, setModalVisible] = useState(false);
    const [isDirty, setIsDirty] = useState(false);

    const existingUser = !params?.isNew;
    const showEmail = !!userEmail || !existingUser;


    const sendEmail = () => {
        const email = 'example@example.com';
        const subject = 'Hello!';
        const body = 'I wanted to reach out to you regarding...';
        const emailUrl = `mailto:${userEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        Linking.openURL(emailUrl).catch(err =>
            Alert.alert('Error', 'An error occurred while trying to send the email')
        );
    };
    const makeCall = () => {
        Linking.openURL(`tel:${userDetails?.phone}`)
            .catch(err => Alert.alert('Error', 'An error occurred while trying to make the call'));
    };
    const markAsDirty = () => setIsDirty(true);

    const hideModal = () => setModalVisible(false);

    const searchByEmail = async (text: string) => await searchUserByEmail(text);
    const saveExpiration = async () => {
        const isTechnician = !userRole && userUID;
        if (isTechnician) {
            await updateTechExpiration(selectedHubId, userExpiration);
        } else {
            await updateUserExpiration(selectedHubId, userUID, userExpiration);
        }
    }
    const getUserAccess = async (selectedUID: string) => {
        try {
            if (selectedUID === 'Installer') {
                selectedUID = UserRole.Technician;
            }
            if (existingUser) {
                const res = await getUserFromHub(selectedHubId, selectedUID);
                if (res) {
                    if (!res?.code) {
                        setUserRole(UserRole.Technician);
                    }
                    console.log('userDetails', userDetails);
                    if (res?.expirationTime) {
                        setUserExpiration(res?.expirationTime);
                    }
                }
            }
        } catch (e) {
            console.log('getUserAccess err: ', e);
        }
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
        markAsDirty();
        const d = new Date(value);
        setUserExpiration(d.getTime());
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
        markAsDirty();
        setOpenDatePicker(true);
        if (!displayTime) {
            setUserExpiration(new Date(Date.now()))
        }
    }

    const handleEnable = async (value: boolean) => {
        setIsEnabled(value);
        markAsDirty();
        if (!userUID) {
            return;
        }
        let expiredDate = null;
        if (!value) {
            expiredDate = Date.now() / 60;
        } else {
            expiredDate = Date.now() + 2000000;
        }
        setUserExpiration(Math.round(expiredDate));
    }

    const handleEmailChange = (value) => {
        markAsDirty();
        setUserEmail(value);
    }
    const handleNameChange = (value) => {
        markAsDirty();
        setUsername(value);
    }

    const handleSave = async () => {
        let found = null;
        try {
            setIsLoading(true);
            const code = createRandom4DigitPinCode();
            found = await searchByEmail(userEmail?.trim());
            if (!found) {
                Alert.alert(t('wrongEmailAddress'), userEmail?.trim());
                return;
            }
            setUserUID(found.uid);
            setUserEmail(found.email);
            setUsername(found.name);
            // setIsEnabled(userUID && (!displayTime || new Date(userExpiration) > new Date()));
            if (username !== params?.user?.user) {
                await saveUserName(uid, selectedHubId, found.uid, username);
                setUsername(username);
            }
            await addUserToHub(selectedHubId, userRole, found.uid, code);
            await saveExpiration();
        } catch (err) {
            Alert.alert('failedToAddUser');
        } finally {
            setIsLoading(false);
            if (found && !existingUser) {
                Alert.alert('', t('userHasBeenAdded'));
            }
            if (found && existingUser) {
                Alert.prompt('', t('userHasBeenUpdated'));
            }
        }
    }

    useEffect(() => {
        if (userUID) {
            const image = getCachedImage(userUID);
            if (!image) {
                downloadImage(`images/users/${userUID}`)
                    .then(res => {
                        setUserImage(res);
                        addToCacheImage(userUID, res);
                    })
                    .catch(err => console.log('downloadImage', err));
            }
        }
    }, [userUID]);

    useEffect(() => {
        if (userUID === "Installer") {
            setDisableRole(true);
        }
    }, [userUID]);

    useEffect(() => {
        const selectedUID = params?.user.uid;
        if (!!selectedUID && selectedHubId) {
            setUserUID(selectedUID);
            getUserAccess(selectedUID);
            getUserName(uid, selectedHubId, selectedUID)
                .then(res => {
                    if (res) {
                        setUsername(res.username);
                    }
                }).catch(err => console.log('getUserName err: ', err));
        }
    }, [params, selectedHubId]);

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
                        style={{right: 10}}
                        onPress={handleSave}>
                        <IconSvg name={IconName.Selected} color={palette.green} fillColor={palette.green}/>
                    </TouchableOpacity>
                ),
            })
        }
    }, [navigation, isDirty]);

    if (isLoading) {
        return <Loader/>
    }


    return (<ScrollView style={$screenWithPadding}>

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

        <View style={styles.avatarContainer}>
            <View style={styles.avatarInnerContainer}>
                <Avatar disableUpload={true} userUrl={userImage}
                        placeholderTop={-26}
                        placeholderHeight={195}
                        placeholderWidth={195}
                        style={styles.avatar}/>
            </View>
        </View>


        {userDetails && <ListItem containerStyle={styles.inputContainer} topDivider={false}>
            <Icon type={IconType.Feather} name={'user'} size={IconSize.Button} color={palette.white}
                  style={{paddingBottom: 2}}/>
            {<ListItemInput maxLength={50}
                            placeholder={'enterName'}
                            inputStyle={{width: 220}}
                            value={username}
                            onChange={value => handleNameChange(value)}
                            title={''}/>}
        </ListItem>}
        {userDetails && <DividerGradient/>}

        {showEmail && <ListItem containerStyle={styles.inputContainer}>
            <Icon type={IconType.Feather} name={'mail'} size={IconSize.Button} color={palette.white}/>
            <ListItemInput maxLength={50}
                           inputStyle={styles.input}
                           placeholder={''}
                           value={userEmail}
                           onChange={value => handleEmailChange(value)}
                           title={''}/>
        </ListItem>}
        {showEmail && <DividerGradient/>}


        {userDetails && <ListItem containerStyle={styles.uidRow} topDivider={false}>
            <Icon type={IconType.Feather} name={'phone'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content style={styles.phoneContainer}>
                <TouchableOpacity onLongPress={makeCall}>
                    <ListItem.Title style={styles.phone} numberOfLines={1}>
                        <ListItemValue style={{fontSize: fontSize.mini}}
                                       value={formatPhoneNumber(userDetails.phone)}/></ListItem.Title>
                    {!userDetails.phoneVerified && <Text style={styles.unverified}>( {t('unverified')} )</Text>}
                </TouchableOpacity>
            </ListItem.Content>
        </ListItem>}
        {userDetails && <DividerGradient/>}

        {userUID && <ListItem containerStyle={styles.uidRow} topDivider={false}>
            <Icon type={IconType.Feather} name={'hash'} size={IconSize.Button} color={palette.white}/>
            <ListItem.Content>
                <ListItemValue value={'uid'}/>
            </ListItem.Content>
            <TouchableOpacity onLongPress={handleLongPress} style={{right: 48, paddingTop: 2}}>
                <ListItem.Title numberOfLines={1}>
                    <ListItemValue style={{fontSize: fontSize.mini}}
                                   value={!userUID ? t('pastFromClipboard') : userUID}/>
                </ListItem.Title>
            </TouchableOpacity>
        </ListItem>}
        {userUID && <DividerGradient/>}

        {existingUser && <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <Icon type={IconType.Feather} name={isEnabled ? 'unlock' : 'lock'} size={IconSize.Button}
                  color={palette.green}/>
            <ListItem.Title style={{flex: 1}}><ListItemTitle title={t('accessSettings')}/></ListItem.Title>
            <ListItem.Content>
                <View style={styles.enabledContainer}>
                    <Text style={styles.enabled}>{t(isEnabled ? 'enabled' : 'disabled')}</Text>
                    <SwitchRow labelText={' '}
                               styles={[styles.switch]}
                               showExclamation={false} isEnabled={isEnabled}
                               onValueChange={value => handleEnable(value)}/>
                </View>
            </ListItem.Content>
        </ListItem>}
        {existingUser && <DividerGradient/>}

        {isEnabled && <View>
            <ListItem containerStyle={[{padding: 0}, $listItem, $screenPadding]} topDivider={false}>
                <Icon type={IconType.Feather} name={'user'} size={IconSize.Button} color={palette.white}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'role'}/></ListItem.Title>
                </ListItem.Content>
                <Picker mode={'dialog'}
                        enabled={existingUser || !disableRole}
                        style={[styles.picker, (disableRole || existingUser) && $grayedOut]}
                        selectedValue={userRole}
                        onValueChange={(itemValue) => setUserRole(itemValue)}>
                    {role === UserRole.Owner && <Picker.Item enabled={false}
                                                             style={userRole === UserRole.Technician ? styles.selectedPicker : styles.pickerItem}
                                                             label={t(UserRole.Technician)}
                                                             value={UserRole.Technician}/>}
                    <Picker.Item style={userRole === UserRole.Owner ? styles.selectedPicker : styles.pickerItem}
                                 label={t(UserRole.Owner)} value={UserRole.Owner}/>
                    <Picker.Item
                        style={userRole === UserRole.Operator ? styles.selectedPicker : styles.pickerItem}
                        label={t(UserRole.Operator)} value={UserRole.Operator}/>
                </Picker>
            </ListItem>
            <DividerGradient/>

            <UsersPinCode userUID={userUID} userCode={userCode} userRole={userRole} showCode={!!params.user}/>
            {existingUser && <ListItem containerStyle={$listItem} topDivider={false}>
                <SimpleLineIcon name={'clock'} color={palette.green} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'expiration'}/></ListItem.Title>
                </ListItem.Content>
                <TouchableOpacity
                    disabled={existingUser}
                    onPress={handleExpirationTimePress}>
                    <ListItem.Title><ListItemValue
                        disabled={role === UserRole.Technician}
                        style={$listItemValue}
                        value={displayTime || t('nonExpiring')}/></ListItem.Title>
                </TouchableOpacity>
            </ListItem>}
            {existingUser && <DividerGradient/>}
        </View>}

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
        {existingUser && <DividerGradient/>}
    </ScrollView>)

}


const styles = StyleSheet.create({
    uidContainer: {
        width: 120,
        left: 0,
    },
    uidText: {...$listItemValue, right: 150, width: 300},
    pastFromClip: {...$textSmallGray, width: 160, right: 60},
    switch: {
        padding: 0,
        top: 0,
        margin: 0,
        left: 20,
        paddingVertical: spacing.xs,
        ...$screenPadding
    },
    phoneContainer: {flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', alignContent: 'center'},
    phone: {
        paddingRight: spacing.xs,
        // paddingHorizontal: spacing.xxs
    },
    enabledContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignContent: 'center'
    },
    enabled: {
        ...$textSmallWhite,
        top: 10,
        minWidth: 64,
        left: 20
    },
    unverified: {padding: 0, ...$textSmallGray},
    uidRow: {backgroundColor: palette.black, paddingVertical: 10},
    nameRow: {paddingVertical: 0, ...$listItem},
    inputContainer: {paddingVertical: 0, ...$listItem},
    input: {paddingTop: 2, top: 0},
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
        backgroundColor: palette.black,
        color: palette.white,
        ...$textSmall
    },
    pickerItem: {
        backgroundColor: palette.black,
        color: palette.gray3,
        ...$textSmall,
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
})



