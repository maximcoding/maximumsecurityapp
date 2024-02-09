import {useStore} from "../../store/app.store";
import {useApiService} from "../../services/api.service";
import React, {useEffect} from "react";
import {$listItem, $screenWithPadding, $textBold, $textWhite} from "../../shared/styles";
import {Screen} from "../../components/Screen/Screen";
import {ListItem} from "@rneui/base";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {navigate} from "../../navigators";
import {SCREENS} from "../index";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {useAuthService} from "../../services/auth.service";

export const UserDetailsScreen = () => {

  const {selectedHubId} = useStore();
  const {getDeviceUsers} = useApiService();
  const {a} = useAuthService();

  useEffect(() => {
    getDeviceUsers(selectedHubId).then(res => {
      console.log('Object keys', Object.keys(res));
    });
  }, []);

  const handleAddUser = () => {
  }

  return (<Screen style={$screenWithPadding}>
    <ListItem containerStyle={$listItem}>
        <ListItem.Title><ListItemTitle style={[$textWhite, $textBold]} title={'User 2'}/></ListItem.Title>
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

  </Screen>)

}
