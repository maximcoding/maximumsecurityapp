import {Screen} from "../../components/Screen/Screen";
import {
    $bottomButton,
    $columnCenter,
    $headerTitle,
    $listItem,
    $screenWithPadding,
    $textBold, $textSemiBold,
    $textWhite
} from "../../shared/styles";
import {ListItem} from "@rneui/base";
import {goBack, navigate} from "../../navigators";
import {NAVIGATIONS, SCREENS} from "../index";
import {Button, IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../components/DividerGradient";
import React, {useEffect, useState} from "react";
import {useApiService} from "../../services/api.service";
import {useStore} from "../../store/app.store";
import {Text, TextStyle, View} from "react-native";
import {HeaderTitle} from "../../components/Titles/HeaderTitle";
import {useTranslation} from "react-i18next";
import {SearchItemList} from "../../components/SearchItemList";
import {spacing} from "../../theme";
import {SearchInput} from "../../components/TextInput/SearchInput";

export const UsersScreen = () => {

    const {t} = useTranslation();
    const {selectedHubId} = useStore();
    const {getDeviceUsers} = useApiService();
    const [UIDS, setUIDS] = useState([]);
    const [res, setRes] = useState(null);
    useEffect(() => {
        getDeviceUsers(selectedHubId).then(res => {
            setRes(res);
            const userIds = Object.keys(res).filter(key => key.length > 20);
            setUIDS(userIds);
        });
    }, []);


    const handleAddUser = () => navigate(SCREENS.UserDetails, {isNew: true})

    return <Screen style={$screenWithPadding}>
        <ListItem containerStyle={$listItem}>
            <ListItem.Content>
                <ListItem.Title>
                    <ListItemTitle style={[$textWhite, $textBold]} title={UIDS?.length ? 'UID' : ''}/>
                </ListItem.Title>
            </ListItem.Content>
            <ListItem.Content style={{paddingRight: 10}}>
                <ListItem.Title>
                    <ListItemTitle style={[$textWhite, $textBold]} title={UIDS?.length ? 'role' : ''}/>
                </ListItem.Title>
            </ListItem.Content>
        </ListItem>
        {!UIDS?.length && <View style={$columnCenter}>
            <Text style={[$textWhite, $textSemiBold]}>{t('noUsers')}</Text>
        </View>}
        {UIDS?.map(userUID => (<ListItem
            key={userUID}
            onPress={() => navigate(SCREENS.UserDetails, {userUID: userUID})} containerStyle={$listItem}>
            <IconSvg name={IconName.User} width={30} height={30}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={userUID.slice(0, 10) + '...'}/></ListItem.Title>
            </ListItem.Content>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={res[userUID]?.role}/></ListItem.Title>
            </ListItem.Content>
            <ListItem.Chevron size={30}/>
        </ListItem>))}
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
