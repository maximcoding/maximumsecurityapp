import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {NAVIGATIONS, SCREENS} from "../../screens";
import React from "react";
import {HubStack} from "./HubStack";
import {SettingsStack} from "./SettingsStack";
import {StackScreenOptions} from "../options/StackScreenOptions";
import {createStackNavigator} from "@react-navigation/stack";
import {TabScreenOptions} from "../options/TabScreenOptions";
import {RoomsStack} from "./RoomsStack";
import {NotificationsStack} from "./NotificationsStack";
import {AddDeviceStack} from "./AddDeviceStack";
import useKeyboardListener from "../../hooks/useKeyboardListener";

export type HomeTabsParamList = {
  [NAVIGATIONS.RoomsStack]: undefined
  [NAVIGATIONS.HubsStack]: undefined
  [NAVIGATIONS.NotificationStack]: undefined
  [NAVIGATIONS.SettingsStack]: undefined
}
const Tab = createBottomTabNavigator<HomeTabsParamList>();

const HomeTabs = () => {
  return (
    <Tab.Navigator screenOptions={TabScreenOptions} initialRouteName={NAVIGATIONS.HubsStack}>
      <Tab.Screen name={NAVIGATIONS.RoomsStack} component={RoomsStack}/>
      <Tab.Screen name={NAVIGATIONS.HubsStack} component={HubStack}/>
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


export const HomeStack = () => {
  return <Stack.Navigator screenOptions={StackScreenOptions} initialRouteName={NAVIGATIONS.HomeTabs}>
    <Stack.Screen name={NAVIGATIONS.HomeTabs} component={HomeTabs}/>
    <Stack.Screen name={NAVIGATIONS.AddDeviceStack} component={AddDeviceStack}/>
  </Stack.Navigator>
}
