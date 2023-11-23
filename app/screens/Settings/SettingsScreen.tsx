import React, {FC} from "react";
import {Alert, Image, Share, TextStyle, ViewStyle} from "react-native";
import {ListItem} from "@rneui/base";
import {useTranslation} from "react-i18next";
import {palette} from "../../theme";
import {ListItemValueButton} from "../../components/ListItem/ListItemValueButton";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle";
import {Screen} from "../../components/Screen/Screen";
import {useStore} from "../../store";
import {ListItemSubtitle} from "../../components/ListItem/ListItemSubTitle";
import {AutoImage} from "../../components";


interface SettingsScreenProps {
}

export const SettingsScreen: FC<SettingsScreenProps> = () => {

  const {uid, logout} = useStore();

  const {t} = useTranslation();

  const handleShareButton = async () => {
    try {
      const result = await Share.share({
        title: t('shareUIDMessage'),
        message: t(uid)
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error: any) {
      Alert.alert(error.message);
    }
  }

  const handleLogout = async () => logout();

  return (
    <Screen>
      <ListItem bottomDivider containerStyle={$listItem}>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'uid'}/></ListItem.Title>
          <ListItem.Subtitle><ListItemSubtitle title={uid ? uid : ''}/></ListItem.Subtitle>
        </ListItem.Content>
        <ListItemValueButton color={palette.orange} title={'share'} iconName={'share-alt'}
                             onPress={handleShareButton}/>
      </ListItem>

      <ListItem bottomDivider containerStyle={$listItem}>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'account'}/></ListItem.Title>
        </ListItem.Content>
        <ListItemValueButton title={'logout'} iconName={'logout'} onPress={handleLogout}/>
      </ListItem>
    </Screen>
  );
};

const $lockScreen: ViewStyle = {
  backgroundColor: palette.black,
  width: '100%',
  position: 'absolute',
  alignSelf: 'center',
  justifyContent: 'center',
}

const $listItem: ViewStyle = {
  backgroundColor: palette.black
};

const $pinLock: ViewStyle = {
  flexDirection: 'row'
}
const $disableChevron: TextStyle = {
  color: palette.gray2
}
