import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {
  ControlMenuOptions,
  ControlMenuScreen,
  ControlMenuScreenProps,
  NAVIGATIONS,
  SCREENS
} from "../../../screens";
import React from "react";
import {ReportsStack} from "./ReportsStack";
import {ZonesStack} from "./ZonesStack";
import {TabScreenOptions} from "../../options/TabScreenOptions";
import {useTranslation} from "react-i18next";
import {getFocusedRouteNameFromRoute} from "@react-navigation/native";
import Icon, {IconType} from "react-native-dynamic-vector-icons";

export type ControlMenuTabsParamList = {
  [SCREENS.ControlMenu]: undefined
  [NAVIGATIONS.ReportsStack]: undefined
  [NAVIGATIONS.ZonesStack]: undefined
}

export type ControlMenuTabsProps<T extends keyof ControlMenuTabsParamList> = NativeStackScreenProps<ControlMenuTabsParamList, T>

const Tab = createBottomTabNavigator<ControlMenuTabsParamList>();

const TabTitle = (route: any, params: any) => {
  const {t} = useTranslation();
  const focusedRoute = getFocusedRouteNameFromRoute(route) ?? ""
  switch (route.name) {
    case NAVIGATIONS.ControlMenuTabs:
      return params.deviceId;
    default:
      return t(route.name);
  }
}

const TabIcon = (route: any, focused: boolean, color: string, size: number) => {
  let iconName = "home";
  const focusedRoute = getFocusedRouteNameFromRoute(route) ?? NAVIGATIONS.DevicesStack;
  switch (route.name) {
    case NAVIGATIONS.DevicesStack:
      iconName = focused ? "layers" : "layers";
      break;
    case NAVIGATIONS.SettingsStack:
      iconName = focused ? "settings" : "settings";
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

export const ControlMenuTabOptions: any = (props: ControlMenuScreenProps) => {
  const initialProps = TabScreenOptions(props);
  return {
    ...initialProps,
    tabBarIcon: ({focused, color, size}: any) => TabIcon(props.route, focused, color, size),
  }
}


export const ControlMenuTabs = ({route, navigation}: any) => {
  const params = route?.params;

  return (
    <Tab.Navigator
      screenOptions={(p) => ControlMenuTabOptions({...p, params})}
      initialRouteName={SCREENS.ControlMenu}>
      <Tab.Screen name={SCREENS.ControlMenu}
                  options={ControlMenuOptions}
                  initialParams={{...params}}
                  component={ControlMenuScreen}/>
      <Tab.Screen name={NAVIGATIONS.ReportsStack}
                  initialParams={{...params}}
                  options={ControlMenuTabOptions}
                  component={ReportsStack}/>
      <Tab.Screen
        name={NAVIGATIONS.ZonesStack}
        initialParams={{...params}}
        component={ZonesStack}/>
    </Tab.Navigator>
  );
};

