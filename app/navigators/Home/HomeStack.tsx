import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {NAVIGATIONS, SCREENS} from "../../screens";
import React from "react";
import {DevicesStack} from "./DevicesStack";
import {SettingsStack} from "./SettingsStack";
import {StackScreenOptions, StackScreenWithBackOptions} from "../options/StackScreenOptions";
import {createStackNavigator} from "@react-navigation/stack";
import {TabScreenOptions} from "../options/TabScreenOptions";
import {RoomsStack} from "./RoomsStack";
import {NotificationsStack} from "./NotificationsStack";
import {AddDeviceStack} from "./AddDeviceStack";

export type HomeTabsParamList = {
  [NAVIGATIONS.RoomsStack]: undefined
  [NAVIGATIONS.DevicesStack]: undefined
  [NAVIGATIONS.NotificationStack]: undefined
  [NAVIGATIONS.SettingsStack]: undefined
}
const Tab = createBottomTabNavigator<HomeTabsParamList>();

const HomeTabs = () => {
  return (
    <Tab.Navigator screenOptions={TabScreenOptions} initialRouteName={NAVIGATIONS.DevicesStack}>
      <Tab.Screen name={NAVIGATIONS.RoomsStack} component={RoomsStack}/>
      <Tab.Screen name={NAVIGATIONS.DevicesStack} component={DevicesStack}/>
      <Tab.Screen name={NAVIGATIONS.NotificationStack} component={NotificationsStack}/>
      <Tab.Screen name={NAVIGATIONS.SettingsStack} component={SettingsStack}/>
    </Tab.Navigator>
  );
};

export type HomeStackParamList = {
  [NAVIGATIONS.HomeTabs]: undefined
  [NAVIGATIONS.AddDeviceStack]: undefined
}
const Stack = createStackNavigator<HomeStackParamList>();

const HomeStackScreenOptions = (props) => ({
    ...StackScreenWithBackOptions(props),
  }
)


export const HomeStack = () => {
  return <Stack.Navigator screenOptions={HomeStackScreenOptions} initialRouteName={NAVIGATIONS.HomeTabs}>
    <Stack.Screen name={NAVIGATIONS.HomeTabs} component={HomeTabs}/>
    <Stack.Screen name={NAVIGATIONS.AddDeviceStack} component={AddDeviceStack}/>
  </Stack.Navigator>
}
