import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {NAVIGATIONS, SCREENS} from "../screens";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import React from "react";
import {palette} from "../theme/themes";
import {DevicesNav} from "./DevicesNav";
import {SettingsNav} from "./SettingsNav";
import {spacing} from "../theme";
import {Button} from "../components";
import {Text, TouchableOpacity} from "react-native";
import {$buttonStyle, $textStyle} from "../shared/styles";


export type HomeTabsParamList = {
  [NAVIGATIONS.Devices]: undefined
  [NAVIGATIONS.Settings]: undefined
  [NAVIGATIONS.Reports]: undefined
  [NAVIGATIONS.Zones]: undefined
}

export type HomeTabsProps<T extends keyof HomeTabsParamList> = NativeStackScreenProps<HomeTabsParamList, T>

const Tab = createBottomTabNavigator<HomeTabsParamList>();
const TabIcon = (route: any, focused: boolean, color: string, size: number) => {
  let iconName = "home";
  switch (route.name) {
    case NAVIGATIONS.Devices:
      iconName = focused ? "layers" : "layers";
      break;
    case NAVIGATIONS.Zones:
      iconName = focused ? "size-actual" : "size-actual";
      break;
    case NAVIGATIONS.Reports:
      iconName = focused ? "notebook" : "notebook";
      break;
    case NAVIGATIONS.Settings:
      iconName = focused ? "settings" : "settings";
      break;
    default:
      iconName = focused ? "account-settings" : "account-settings";
      break;
  }
  return (
    <Icon
      type={IconType.SimpleLineIcons}
      name={iconName}
      size={size}
      color={color}
    />
  );
};

const TabTitle = (route: any) => {
  switch (route.name) {
    case NAVIGATIONS.Devices:
      return SCREENS.Devices;
    case NAVIGATIONS.Zones:
      return SCREENS.Zones;
    case NAVIGATIONS.Reports:
      return SCREENS.Reports;
    case NAVIGATIONS.Settings:
      return SCREENS.Settings;
  }
}

const bottomTabScreenOptions: any = ({route}: any) => ({
  headerShown: false,
  title: TabTitle(route),
  tabBarIcon: ({focused, color, size}: any) => TabIcon(route, focused, color, size),
  tabBarActiveTintColor: palette.primary,
  tabBarInactiveTintColor: "gray",
  tabBarLabelStyle: {
    fontWeight: 'bold',
  },
  tabBarStyle: {
    height: 70,
    paddingBottom: spacing.sm,
    backgroundColor: palette.background
  },
  headerStyle: {
    backgroundColor: palette.background,
  },
  // tabBarOptions: {
  //   activeTintColor: '#000',
  //   inactiveTintColor: '#ccc',
  // },
  headerTransparent: false,
  headerTintColor: palette.white,
  // headerTitleStyle: {fontWeight: 'bold'},
  unmountOnBlur: true, // return to initial tab screen
});

export const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={bottomTabScreenOptions}
      initialRouteName={NAVIGATIONS.Devices}>
      <Tab.Screen name={NAVIGATIONS.Devices} component={DevicesNav}/>
      {/*<Tab.Screen name={NAVIGATIONS.Reports} component={ReportsNav}/>*/}
      {/*<Tab.Screen name={NAVIGATIONS.Zones} component={ZonesNav}/>*/}
      <Tab.Screen name={NAVIGATIONS.Settings} component={SettingsNav}/>
    </Tab.Navigator>
  );
};

