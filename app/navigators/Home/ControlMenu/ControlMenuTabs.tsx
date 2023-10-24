import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {
  ControlMenuOptions,
  ControlMenu,
  ControlMenuScreenProps,
  NAVIGATIONS,
  SCREENS
} from "../../../screens";
import React from "react";
import {ReportsStack} from "./ReportsStack";
import {ZonesStack} from "./ZonesStack";
import {TabScreenOptions} from "../../options/TabScreenOptions";
import {getFocusedRouteNameFromRoute} from "@react-navigation/native";
import {IconSvg} from "../../../components";
import {FlagName} from "../../../assets";

export type ControlMenuTabsParamList = {
  [SCREENS.ControlMenu]: undefined
  [NAVIGATIONS.ReportsStack]: undefined
  [NAVIGATIONS.ZonesStack]: undefined
}

export type ControlMenuTabsProps<T extends keyof ControlMenuTabsParamList> = NativeStackScreenProps<ControlMenuTabsParamList, T>

const Tab = createBottomTabNavigator<ControlMenuTabsParamList>();


const ControlMenuBottomTabIcon = (route: any, focused: boolean, color: string, size: number) => {
  let style = {};
  const focusedRoute = getFocusedRouteNameFromRoute(route) ?? NAVIGATIONS.DevicesStack;
  let iconName = FlagName.Israel;
  switch (route.name) {
    case SCREENS.ControlMenu:
      style = {
        transform: [{rotate: '180deg'}]
      };
      break;
    case NAVIGATIONS.ReportsStack:
      break;
    case NAVIGATIONS.ZonesStack:
      style = {transform: [{rotate: '180deg'}]};
      break;
  }
  return (
    <IconSvg
      style={style}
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
    tabBarIcon: ({focused, color, size}: any) => ControlMenuBottomTabIcon(props.route, focused, color, size),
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
                  component={ControlMenu}/>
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

