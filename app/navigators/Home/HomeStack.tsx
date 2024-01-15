import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {NAVIGATIONS, SCREENS} from "../../screens";
import React, {useCallback, useEffect} from "react";
import {HubsStack, SandwichButton} from "./HubsStack";
import {
  StackScreenOptions,
  StackScreenWithBackButtonHeaderTitleOptions,
  StackScreenWithHeaderOptions
} from "../options/StackScreenOptions";
import {createStackNavigator} from "@react-navigation/stack";
import {TabScreenOptions} from "../options/TabScreenOptions";
import {RoomsStack} from "./RoomsStack";
import {NotificationsStack} from "./NotificationsStack";
import {AddHubStack} from "./AddHubStack";
import {AddDeviceStack} from "./AddDeviceStack";
import {YoutubeStack} from "./YoutubeStack";
import {UserMenuStack} from "./UserMenuStack";
import {useFocusEffect} from "@react-navigation/native";
import {getMessagingPermissionsToken} from "../../utils/permissions";
import {useStore} from "../../store";
import {useAndroidToast} from "../../hooks/useAndroidToast";
import {ZoneFeatures} from "../../screens/Hubs/ZoneFeatures/ZoneFeatures";
import {AvatarUserName} from "../../components/Avatar/AvatarUserName";
import {BackButton} from "../../components/Buttons/BackButton";
import {navigate} from "../navigationUtilities";

export type HomeTabsParamList = {
  [NAVIGATIONS.RoomsStack]: undefined
  [NAVIGATIONS.HubsStack]: undefined
  [NAVIGATIONS.NotificationStack]: undefined
  [NAVIGATIONS.YoutubeStack]: undefined
}
const Tab = createBottomTabNavigator<HomeTabsParamList>();

const HomeTabs = () => {

  const {setFcmTokens, updateFcmTokens, fcmTokens, uid} = useStore();
  const {showToast} = useAndroidToast();

  useEffect(() => {
    if (uid) {
      getMessagingPermissionsToken()
        .then(res => {
          const {status, newToken} = res;
          setFcmTokens(newToken);
          showToast('updating fcm to user ' + JSON.stringify(Object.entries(fcmTokens)))
          updateFcmTokens();
        });
    }
  }, [uid]);


  return (
    <Tab.Navigator screenOptions={TabScreenOptions} initialRouteName={NAVIGATIONS.HubsStack}>
      <Tab.Screen name={NAVIGATIONS.RoomsStack} component={RoomsStack}/>
      <Tab.Screen name={NAVIGATIONS.HubsStack} component={HubsStack}/>
      <Tab.Screen name={NAVIGATIONS.NotificationStack} component={NotificationsStack}/>
      <Tab.Screen name={NAVIGATIONS.YoutubeStack} component={YoutubeStack}/>
    </Tab.Navigator>
  );
};

export type HomeStackParamList = {
  [SCREENS.Languages]: undefined,
  [NAVIGATIONS.OnBoarding]: undefined,
  [NAVIGATIONS.HomeTabs]: undefined,
  [NAVIGATIONS.AddHubStack]: undefined,
  [NAVIGATIONS.AddDeviceStack]: undefined
  [NAVIGATIONS.UserMenuStack]: undefined
  [SCREENS.ZoneFeatures]: undefined
}
const Stack = createStackNavigator<HomeStackParamList>();


export const HomeStack = (props) => {

  return <Stack.Navigator initialRouteName={NAVIGATIONS.HomeTabs} screenOptions={StackScreenOptions}>
    <Stack.Screen name={NAVIGATIONS.HomeTabs} component={HomeTabs}/>
    <Stack.Screen name={NAVIGATIONS.AddHubStack} component={AddHubStack}/>
    <Stack.Screen name={NAVIGATIONS.AddDeviceStack} component={AddDeviceStack}/>
    <Stack.Screen name={NAVIGATIONS.UserMenuStack} component={UserMenuStack}/>
    <Stack.Screen options={ZoneFeatureOptions} name={SCREENS.ZoneFeatures} component={ZoneFeatures}/>
  </Stack.Navigator>
}


export const ZoneFeatureOptions = (props: any) => {
  return {
    ...StackScreenWithBackButtonHeaderTitleOptions(props),
    headerTitleContainerStyle: {
      paddingVertical: 10,
    },
    headerRight: () => <SandwichButton/>,
  }
}
