import React, {FC} from "react";
import {Alert, Share, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {ListItem} from "@rneui/base";
import {useTranslation} from "react-i18next";
import {palette} from "../../theme/themes";
import {ListItemValueButton} from "../../components/ListItemValueButton";
import {ListItemTitle} from "../../components/ListItemTitle";
import {Screen} from "../../components/Screen";
import {useAppStore} from "../../store";
import {ListItemSubtitle} from "../../components/ListItemSubTitle";
import {navigate} from "../../navigators";
import {SCREENS} from "../index";


interface SettingsScreenProps {
}

export const SettingsScreen: FC<SettingsScreenProps> = () => {

  const {uid, logout} = useAppStore();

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
        <ListItemValueButton color={palette.secondary} title={'share'} iconName={'share-alt'}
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
  backgroundColor: palette.background,
  width: '100%',
  position: 'absolute',
  alignSelf: 'center',
  justifyContent: 'center',
}

const $listItem: ViewStyle = {
  backgroundColor: palette.background
};

const $pinLock: ViewStyle = {
  flexDirection: 'row'
}
const $disableChevron: TextStyle = {
  color: palette.disabled
}
