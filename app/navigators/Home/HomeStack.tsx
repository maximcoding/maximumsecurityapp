import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {NAVIGATIONS} from "../../screens";
import React from "react";
import {DevicesStack} from "./DevicesStack";
import {SettingsStack} from "./SettingsStack";
import {TabScreenOptions} from "../options/TabScreenOptions";
import {StackScreenOptions} from "../options/StackScreenOptions";
import {ControlMenuTabs} from "./ControlMenu/ControlMenuTabs";
import {createStackNavigator} from "@react-navigation/stack";

export type HomeTabsParamList = {
  [NAVIGATIONS.DevicesStack]: undefined
  [NAVIGATIONS.SettingsStack]: undefined
}

export type HomeTabProps<T extends keyof HomeTabsParamList> = NativeStackScreenProps<HomeTabsParamList, T>
const Tab = createBottomTabNavigator<HomeTabsParamList>();

const HomeTabs = () => {
  return (
    <Tab.Navigator screenOptions={TabScreenOptions} initialRouteName={NAVIGATIONS.DevicesStack}>
      <Tab.Screen name={NAVIGATIONS.DevicesStack} component={DevicesStack}/>
      <Tab.Screen name={NAVIGATIONS.SettingsStack} component={SettingsStack}/>
    </Tab.Navigator>
  );
};

export type HomeStackParamList = {
  [NAVIGATIONS.HomeTabs]: undefined
  [NAVIGATIONS.SettingsStack]: undefined
  [NAVIGATIONS.ControlMenuTabs]: undefined
}
const Stack = createStackNavigator<HomeStackParamList>();

const HomeStackScreenOptions = {
  ...StackScreenOptions,
  gestureEnabled: false,
  headerShown: false
};


export const HomeStack = () => {
  return <Stack.Navigator screenOptions={HomeStackScreenOptions}
                          initialRouteName={NAVIGATIONS.HomeTabs}>
    <Stack.Screen name={NAVIGATIONS.HomeTabs} component={HomeTabs}/>
    <Stack.Screen name={NAVIGATIONS.ControlMenuTabs} component={ControlMenuTabs}/>
  </Stack.Navigator>
}
