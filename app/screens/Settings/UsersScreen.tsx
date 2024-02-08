import {Screen} from "../../components/Screen/Screen";
import {$bottomButton, $listItem, $screenWithPadding, $textBold, $textWhite} from "../../shared/styles";
import {ListItem} from "@rneui/base";
import {goBack, navigate} from "../../navigators";
import {NAVIGATIONS, SCREENS} from "../index";
import {Button, IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../components/DividerGradient";
import React, {useEffect} from "react";
import {useApiService} from "../../services/api.service";
import {useStore} from "../../store/app.store";
import {View} from "react-native";

export const UsersScreen = () => {

  const {selectedHubId} = useStore();
  const {getDeviceUsers} = useApiService();

  useEffect(() => {
    getDeviceUsers(selectedHubId).then(res => {
      console.log('res', res);
    });
  }, []);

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

    <ListItem onPress={() => navigate(SCREENS.UserDetails)} containerStyle={$listItem}>
      <IconSvg name={IconName.User} width={30} height={30}/>
      <ListItem.Content>
        <ListItem.Title><ListItemTitle title={'user1'}/></ListItem.Title>
      </ListItem.Content>
      <ListItem.Content>
        <ListItem.Title><ListItemTitle title={'user1'}/></ListItem.Title>
      </ListItem.Content>
      <ListItem.Chevron size={30}/>
    </ListItem>

    <View style={$bottomButton}>
      <Button onPress={handleAddUser} title={'addUserPlus'}/>
    </View>

    <DividerGradient/>
  </Screen>

}
