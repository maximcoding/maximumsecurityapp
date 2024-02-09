import {Screen} from "../../components/Screen/Screen";
import {$bottomButton, $listItem, $screenWithPadding, $textBold, $textWhite} from "../../shared/styles";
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
import {View} from "react-native";
import {useTranslation} from "react-i18next";
import {UserRole} from "../../types";

interface DeviceUser {
  code: number;
  expirationTime: string;
  role: UserRole;
}

export const UsersScreen = () => {

  const {selectedHubId} = useStore();
  const {getDeviceUsers} = useApiService();
  const [users, setUsers] = useState<DeviceUser[]>([]);
  const {t} = useTranslation();

  useEffect(() => {
    getDeviceUsers(selectedHubId).then((res: DeviceUser[]) => {
      const data = Object.values(res).filter(obj => !!obj['role']);
      setUsers(data);
    });
  }, [selectedHubId]);

  const handleAddUser = () => {

  }

  return <Screen style={$screenWithPadding}>

    <ListItem containerStyle={$listItem}>
      <ListItem.Content>
        <ListItem.Title><ListItemTitle style={[$textWhite, $textBold]} title={'username'}/></ListItem.Title>
      </ListItem.Content>
      <ListItem.Content style={{paddingRight: 10}}>
        <ListItem.Title><ListItemTitle style={[$textWhite, $textBold]} title={'role'}/></ListItem.Title>
      </ListItem.Content>
    </ListItem>

    {users?.map((user: DeviceUser, index) => {
      return <View>
        <ListItem onPress={() => navigate(SCREENS.UserDetails)} containerStyle={$listItem}>
          <IconSvg name={IconName.User} width={30} height={30}/>
          <ListItem.Content>
            <ListItem.Title><ListItemTitle title={t('user') + ' ' + (index + 1)}/></ListItem.Title>
          </ListItem.Content>
          <ListItem.Content>
            <ListItem.Title><ListItemTitle title={user.role}/></ListItem.Title>
          </ListItem.Content>
          <ListItem.Chevron size={30}/>
        </ListItem>
        <DividerGradient/>
      </View>
    })
    }

    <View style={$bottomButton}>
      <Button onPress={handleAddUser} title={'addUserPlus'}/>
    </View>

    <DividerGradient/>
  </Screen>

}
