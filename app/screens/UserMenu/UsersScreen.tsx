import {Screen} from "../../components/Screen/Screen";
import {
    $bottomButton,
    $columnCenter,
    $headerTitle,
    $listItem,
    $screenWithPadding,
    $textBold,
    $textSemiBold,
    $textWhite
} from "../../shared/styles";
import {ListItem} from "@rneui/base";
import {navigate} from "../../navigators";
import {SCREENS} from "../index";
import {Button, IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../components/DividerGradient";
import React, {useCallback, useEffect, useState} from "react";
import {useApiService} from "../../services/api.service";
import {useStore} from "../../store/app.store";
import {Alert, StyleSheet, Text, TextStyle, View} from "react-native";
import {useTranslation} from "react-i18next";
import {spacing} from "../../theme";
import SwipeableListItem from "../../components/SwipeableListItem";
import {useUserAcl} from "../../hooks/useUserAcl.tsx";
import {UserRole} from "../../types";
import {ListItemValue} from "../../components/ListItem/ListItemValue.tsx";
import {useFocusEffect} from "@react-navigation/native";
import {flatMap} from "../../utils";

export const UsersScreen = () => {

    const {role} = useUserAcl();
    const {t} = useTranslation();
    const {selectedHubId, isLoading, setIsLoading, uid} = useStore();
    const {getDeviceUsers} = useApiService();
    const [UIDS, setUIDS] = useState([]);
    const [users, setUsers] = useState([]);

    const [emails, setEmails] = useState([]);
    const [res, setRes] = useState(null);
    const {removeUserFromHub, getUsersByHubID} = useApiService();


    const filterSelectedUID = (uids, uid) => uids.filter(key => key !== uid);
    const filterOnlyUIDs = (uids) => uids?.filter(key => key.length > 20);
    const addTechnician = (uids) => [...uids, t('installer')];
    const loadUsersFromHub = async () => {
        setIsLoading(true);
        const res = await getDeviceUsers(selectedHubId);
        setRes(res);
        let uids = Object.keys(res);
        // uids = filterSelectedUID(uids, uid);
        uids = filterOnlyUIDs(uids);
        uids = addTechnician(uids);
        setUIDS(uids);
        setIsLoading(false);
    }


    useFocusEffect(
        useCallback(() => {

            if (selectedHubId) {
                getUsersByHubID(selectedHubId)
                    .then((res: any) => {
                        if (res) {
                            setUsers(res);
                        }
                    })
                    .catch(err => console.log('getUsersByHubID', err));
            }

            loadUsersFromHub();
        }, [selectedHubId, role])
    );


    const handleAddUser = () => navigate(SCREENS.UserDetails, {isNew: true})

    const handleRemove = async (uid: string) => {
        try {
            await removeUserFromHub(selectedHubId, uid);
        } catch (e) {
            Alert.alert('could not removed user');
        }
        setUIDS(UIDS.filter(item => item !== uid));
    };


    return <Screen style={{}}>
        <ListItem containerStyle={[$listItem, {padding: 0, margin: 0, paddingLeft: 20}]}>
            <ListItem.Content>
                <ListItem.Title>
                    <ListItemTitle style={[$textWhite, $textBold]} title={UIDS?.length ? t('email') : ''}/>
                </ListItem.Title>
            </ListItem.Content>
            <ListItem.Content style={{left: 18}}>
                <ListItem.Title>
                    <ListItemTitle style={[$textWhite, $textBold]} title={UIDS?.length ? t('role') : ''}/>
                </ListItem.Title>
            </ListItem.Content>
        </ListItem>
        {!UIDS?.length && !isLoading && <View style={$columnCenter}>
            <Text style={[$textWhite, $textSemiBold]}>{t('noUsers')}</Text>
        </View>}
        {UIDS?.map(uid => {
            return <SwipeableListItem key={uid} item={uid}
                                      onSwipeFromLeft={() => handleRemove(uid)}>
                <ListItem
                    key={uid}
                    onPress={() => navigate(SCREENS.UserDetails, {user: {...users[uid], uid}})}
                    containerStyle={$listItem}>
                    <IconSvg name={IconName.User}/>
                    <ListItem.Content>
                        <ListItem.Title>
                            <ListItemValue
                                value={users[uid]?.email?.length > 18 ? users[uid]?.email.slice(0, 18) + '...' : users[uid]?.email}/>
                        </ListItem.Title>
                    </ListItem.Content>

                    <ListItem.Content style={{left: 30}}>
                        <ListItem.Title><ListItemValue
                            value={t(users[uid]?.deviceInfo?.role || UserRole.Technician)}/></ListItem.Title>
                    </ListItem.Content>
                    <ListItem.Chevron size={30}/>
                </ListItem>
                <DividerGradient/>
            </SwipeableListItem>
        })}
        <View style={[$bottomButton, $screenWithPadding]}>
            <Button onPress={handleAddUser} title={'addUserPlus'}/>
        </View>
        <DividerGradient/>
    </Screen>
}

const $dropdown = {
    paddingTop: spacing.lg
}

const $noDataText: TextStyle = {
    ...$headerTitle,
    backgroundColor: 'red',
    flexDirection: 'column',
    flex: 1,
    alignSelf: 'center',
    textAlign: 'center',
    justifyContent: 'center',
    alignContent: 'center'
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 50,
    },
    rightAction: {
        backgroundColor: 'red',
        // justifyContent: 'center',
        // flex: 1,
        // alignItems: 'flex-end',
        // paddingRight: 20,
    },
    actionText: {
        color: 'white',
        fontWeight: '600',
        padding: 20,
    },
});
