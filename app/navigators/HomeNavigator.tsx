import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {NAVIGATIONS, ReportsScreen, SCREENS, SettingsScreen, ZonesScreen} from "../screens";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {useThemeStore} from "../store";
import React from "react";
import {palette} from "../theme/themes";
import {DevicesNavigator} from "./DevicesNavigator";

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
export const HomeNavigator = () => {

  const {isDarkMode} = useThemeStore();
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarIcon: ({focused, color, size}) => TabIcon(route, focused, color, size - 3),
        tabBarActiveTintColor: palette.primary,
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          backgroundColor: isDarkMode ? palette.black : palette.white
        }
      })}
      initialRouteName={NAVIGATIONS.Devices}>
      <Tab.Screen name={NAVIGATIONS.Devices} component={DevicesNavigator}/>
      <Tab.Screen name={NAVIGATIONS.Reports} component={ReportsScreen}/>
      <Tab.Screen name={NAVIGATIONS.Zones} component={ZonesScreen}/>
      <Tab.Screen name={NAVIGATIONS.Settings} component={SettingsScreen}/>
    </Tab.Navigator>
  );
};
