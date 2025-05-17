import React, {useCallback, useLayoutEffect, useState} from "react";
import {Alert, FlatList, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {Screen} from "../../components/Screen/Screen";
import {ListItem} from "@rneui/base";
import {goBack, navigate} from "../../navigators";
import {NAVIGATIONS, SCREENS} from "../index";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../components/DividerGradient";
import {useApiService} from "../../services/api.service";
import {useStore} from "../../store/app.store";
import {useTranslation} from "react-i18next";
import SwipeListItem from "../../components/SwipeListItem.tsx";
import {useUserAcl} from "../../hooks/useUserAcl.tsx";
import {UserRole} from "../../types";
import {ListItemValue} from "../../components/ListItem/ListItemValue.tsx";
import {useFocusEffect} from "@react-navigation/native";

import {
    $bottomButton,
    $columnCenter,
    $headerTitle,
    $listItem,
    $screenWithPadding,
    $textBold,
    $textSemiBold, $textSmallGray,
    $textWhite,
} from "../../shared/styles";
import {fontSize, palette, spacing} from "../../theme";
import {Loader} from "../../components/Loader.tsx";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {isRTL} from "../../i18n";
import {IconSize} from "../../theme/sizing.ts";
import {UserProfile} from "../../types/userProfile.tsx";
import {RemoveButton} from "../../components/Buttons/RemoveButton.tsx";
import {ConfirmRemoveModal} from "../../components/Modal/ConfirmRemoveModal.tsx";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {BackButton} from "../../components/Buttons/BackButton.tsx";

export const UsersScreen = ({navigation}) => {

    // useLayoutEffect(() => {
    //     navigation.setOptions({
    //         headerLeft: () => <BackButton onPress={() => {
    //             navigate(NAVIGATIONS.HubsStack);
    //         }}/>,
    //         headerRight: () => (
    //             <TouchableOpacity style={{padding: spacing.sm}}>
    //                 <SimpleLineIcon name={'cloud-download'} color={palette.green} size={IconSize.RoundButton}/>
    //                 <Text style={[$textSmallGray, {fontSize: fontSize.tiny}]}>Sync</Text>
    //             </TouchableOpacity>
    //         ),
    //     })
    // }, [navigation]);

    const {role, myUID} = useUserAcl();

    const {t} = useTranslation();
    const {
        selectedHubId,
        isLoading,
        setIsLoading,
        getDeviceUsers,
        setDeviceUsers,
        setDeviceUIds,
        getDeviceUIds,
        refreshCache,
        uid
    } = useStore();
    const {getDeviceAcl, removeUserFromHub, getUsersByHubID, saveUserName, getUserName} = useApiService();

    const [UIDS, setUIDS] = useState<string[]>();
    const [users, setUsers] = useState([]);
    const [usernamesMap, setUsernamesMap] = useState({});
    const [isModalVisible, setModalVisible] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<any>();
    const navigateUserDetails = (uid: string) => {
        navigate(SCREENS.UserDetails, {user: {...users[uid], uid, role: !uid ? UserRole.Technician : ''}})
    }

    const navigateAddNewUser = useCallback(() => navigate(SCREENS.UserDetails, {
        isNew: true,
        user: {role: UserRole.Operator}
    }), []);
    const filterSelectedUID = useCallback((uids, uid) => uids.filter((key) => key !== uid), []);
    const filterOnlyUIDs = useCallback((uids) => uids?.filter((key) => {
        const showTechForUsers = role !== UserRole.Technician && key === 'tech';
        if (key.length > 20) {
            return key || showTechForUsers;
        }
    }), []);

    const updateUserNames = async (uids) => {
        let namesMap = {};
        if(!uids) {
            console.log('no uids');
            return;
        }
        await Promise.all(uids?.map(async (userUid) => {
            const res = await getUserName(uid, selectedHubId, userUid);
            namesMap[userUid] = res?.username;
            return res;
        }));
        setUsernamesMap(namesMap);
    }

    const loadUsersFromHub = useCallback(async () => {
        const cachedUids = getDeviceUIds(selectedHubId);
        if (cachedUids) {
            setUIDS(cachedUids);
        }
        const res = await getDeviceAcl(selectedHubId);
        setIsLoading(false);
        let uids = Object.keys(res);
        uids = filterOnlyUIDs(uids);
        setDeviceUIds(selectedHubId, uids);
        if (uids?.length && uids?.join('') === cachedUids?.join('')) {
            return;
        }
        setUIDS(uids);
        updateUserNames(uids);
    }, [selectedHubId, getDeviceAcl, filterOnlyUIDs]);

    useFocusEffect(useCallback(() => {
        setIsLoading(true);
        if (selectedHubId) {
            const users = getDeviceUsers(selectedHubId);
            if (users) {
                setUsers(users);
            }
            getUsersByHubID(selectedHubId)
                .then((res) => {
                    if (res) {
                        setDeviceUsers(selectedHubId, res);
                        setUsers(res);
                    }
                })
                .catch((err) => console.log("getUsersByHubID", err))
                .finally(() => setIsLoading(false));
        }
        loadUsersFromHub();
    }, [selectedHubId, getDeviceUsers, getUsersByHubID, setDeviceUsers, loadUsersFromHub]));

    const handleRemove = async () => {
        try {
            await removeUserFromHub(selectedHubId, itemToRemove.uid);
            const newUIDS = UIDS?.filter((item) => item !== itemToRemove.uid);
            setUIDS(newUIDS);
            await saveUserName(uid, selectedHubId, uid, '');
        } catch (err) {
            Alert.alert("Could not remove user", err?.message);
        }
    }


    useLayoutEffect(() => {
        if (role === UserRole.Operator || !role) {
            return;
        }
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity
                    style={{padding: spacing.sm}}
                    onPress={navigateAddNewUser}>
                    <IconSvg name={IconName.Plus}
                             color={palette.green}/>
                </TouchableOpacity>
            ),
        });
        console.log('role',role);

    }, [navigation, role]);

    const formatUsername = useCallback((user: UserProfile, uid: string) => {
        let username = '';
        if (uid === UserRole.Technician) {
            username = t(uid);
        } else {
            username = getUsername(user, uid);
            if (username?.length > 15) {
                username = username.slice(0, 15) + "...";
            }
        }
        return username;
    }, []);

    const formatRole = (uid: string) => {
        if (uid === UserRole.Technician) {
            return t(uid);
        }
        let role = t(users[uid]?.deviceInfo?.role);
        if (myUID === uid) {
            return role + ` (${t('me')})`
        }
        return role;
    }

    const getUsername = (user: UserProfile, uid: string) => {
        const username = usernamesMap[uid];
        if (username) {
            return username;
        }
        if (!user) {
            return;
        }
        if (user.firstName || user.lastName) {
            return user.firstName + ' ' + user.lastName;
        }
        return user.email;
    }


    const renderUserItem = useCallback(
        ({item: uid}) => {
            return (
                <SwipeListItem
                    key={uid}
                    swipeContent={<RemoveButton onPress={() => onRemovePress(users[uid], uid)}/>}>
                    <ListItem
                        onPress={() => navigateUserDetails(uid)}
                        containerStyle={[styles.listItem]}>
                        <IconSvg name={IconName.User}/>
                        <ListItem.Content>
                            <ListItem.Title>
                                <ListItemValue
                                    style={{color: uid === myUID ? palette.orange : palette.white}}
                                    value={formatUsername(users[uid], uid)}/>
                            </ListItem.Title>
                        </ListItem.Content>
                        <ListItem.Content style={styles.listItemContentLeft}>
                            <ListItem.Title>
                                <ListItemValue
                                    style={{color: uid === myUID ? palette.orange : palette.white}}
                                    value={formatRole(uid)}/>
                            </ListItem.Title>
                        </ListItem.Content>
                        <ChevronIcon
                            direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right}
                            size={IconSize.Button}/>
                    </ListItem>
                    <DividerGradient/>
                </SwipeListItem>
            );
        },
        [users, handleRemove, t, formatUsername]
    );

    const keyExtractor = useCallback((item) => item, []);


    const hideConfirmModal = () => setModalVisible(false);

    const confirmRemove = async () => {
        await handleRemove();
        hideConfirmModal();
    };

    const onRemovePress = async (user: UserProfile, uid: string) => {
        if (user) {
            setModalVisible(true);
            setItemToRemove({...user, uid});
        } else {
            console.log('onRemovePress no user')
        }
    }
    return (
        <Screen style={styles.screen}>
            <ConfirmRemoveModal
                title={'userRemoval'}
                isVisible={isModalVisible}
                removeText={`${itemToRemove ? getUsername(itemToRemove, itemToRemove?.uid) : ''}?`}
                onDismiss={hideConfirmModal}
                onConfirm={confirmRemove}
            />
            {isLoading && <Loader/>}
            <ListItem containerStyle={[styles.listItem, styles.listItemContainer]}>
                <ListItem.Content style={styles.listItemContent}>
                    <ListItem.Title>
                        <ListItemTitle
                            style={[styles.textWhite, styles.textBold]}
                            title={UIDS?.length ? t("username") : ""}/>
                    </ListItem.Title>
                </ListItem.Content>
                <ListItem.Content style={styles.listItemContent}>
                    <ListItem.Title>
                        <ListItemTitle
                            style={[styles.textWhite, styles.textBold]}
                            title={UIDS?.length ? t("role") : ""}/>
                    </ListItem.Title>
                </ListItem.Content>
            </ListItem>
            {UIDS?.length === 0 && !isLoading && (
                <View style={styles.columnCenter}>
                    <Text style={[styles.textWhite, styles.textSemiBold]}>{t("noUsers")}</Text>
                </View>
            )}
            <FlatList
                data={UIDS}
                renderItem={renderUserItem}
                keyExtractor={keyExtractor}
            />
            {/*<View style={[styles.bottomButton, styles.screenWithPadding]}>*/}
            {/*    <Button onPress={navigateAddNewUser} title={"addUserPlus"}/>*/}
            {/*</View>*/}
        </Screen>
    );
};


const styles = StyleSheet.create({
    screen: {},
    listItem: $listItem,
    listItemContainer: {
        padding: 0,
        margin: 0,
        paddingLeft: 20,
    },
    listItemContent: {
        left: isRTL ? 50 : 18,
    },
    listItemContentLeft: {
        left: isRTL ? 60 : 30,
    },
    columnCenter: $columnCenter,
    textWhite: $textWhite,
    textBold: $textBold,
    textSemiBold: $textSemiBold,
    bottomButton: $bottomButton,
    screenWithPadding: $screenWithPadding,
    container: {
        flex: 1,
        marginTop: 50,
    },
    rightAction: {
        backgroundColor: "red",
    },
    actionText: {
        color: "white",
        fontWeight: "600",
        padding: 20,
    },
    dropdown: {
        paddingTop: spacing.lg,
    },
    noDataText: {
        ...$headerTitle,
        backgroundColor: "red",
        flexDirection: "column",
        flex: 1,
        alignSelf: "center",
        textAlign: "center",
        justifyContent: "center",
        alignContent: "center",
    },
});
