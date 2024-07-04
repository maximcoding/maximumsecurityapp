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
    const loadData = async () => {
        setIsLoading(true);
        const res = await getDeviceUsers(selectedHubId);
        setRes(res);
        let uids = Object.keys(res);
        uids = filterSelectedUID(uids, uid);
        uids = filterOnlyUIDs(uids);
        if (role === UserRole.Owner) {
            setUIDS(addTechnician(uids));
        } else {
            setUIDS(uids);
        }
        setIsLoading(false);
    }


    useFocusEffect(
        useCallback(() => {

            if (selectedHubId) {
                getUsersByHubID(selectedHubId)
                    .then((res: any) => {
                        console.log('getUsersByHubID response', res);
                        setUsers(res);
                    })
                    .catch(err => console.log('getUsersByHubID', err));
            }

            loadData();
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


    return <Screen style={$screenWithPadding}>
        <ListItem containerStyle={$listItem}>
            <ListItem.Content>
                <ListItem.Title>
                    <ListItemTitle style={[$textWhite, $textBold]} title={UIDS?.length ? t('UID') : ''}/>
                </ListItem.Title>
            </ListItem.Content>
            <ListItem.Content style={{paddingRight: 10}}>
                <ListItem.Title>
                    <ListItemTitle style={[$textWhite, $textBold]} title={UIDS?.length ? t('role') : ''}/>
                </ListItem.Title>
            </ListItem.Content>
        </ListItem>
        {!UIDS?.length && !isLoading && <View style={$columnCenter}>
            <Text style={[$textWhite, $textSemiBold]}>{t('noUsers')}</Text>
        </View>}
        {UIDS?.map(item => {
            return <SwipeableListItem key={item} item={item}
                                      onSwipeFromLeft={() => handleRemove(item)}>
                <ListItem
                    key={item}
                    onPress={() => navigate(SCREENS.UserDetails, {userUID: item})}
                    containerStyle={$listItem}>
                    <IconSvg name={IconName.User} width={30} height={30}/>
                    <ListItem.Content>
                        <ListItem.Title><ListItemValue
                            value={item.length > 10 ? item.slice(0, 10) + '...' : item}/></ListItem.Title>
                    </ListItem.Content>
                    <ListItem.Content>
                        <ListItem.Title><ListItemValue
                            value={t(res[item]?.role || UserRole.Technician)}/></ListItem.Title>
                    </ListItem.Content>
                    <ListItem.Chevron size={30}/>
                </ListItem>
                <DividerGradient/>
            </SwipeableListItem>
        })}
        <View style={$bottomButton}>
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
