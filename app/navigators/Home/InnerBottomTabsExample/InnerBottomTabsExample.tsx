import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {
  HubControlMenuScreen,
  ControlMenuScreenProps,
  NAVIGATIONS,
} from "../../../screens";
import React from "react";
import {ReportsStack} from "../ReportsStack";
import {ZonesStack} from "../ZonesStack";
import {TabScreenOptions} from "../../options/TabScreenOptions";
import {getFocusedRouteNameFromRoute} from "@react-navigation/native";
import {IconSvg} from "../../../components";
import {FlagName} from "../../../assets";
import {navigate} from "../../navigationUtilities";
import {BackButton} from "../../../components/Buttons/BackButton";

export type InnerBottomTabsParamList = {
  [NAVIGATIONS.RoomsStack]: undefined
  [NAVIGATIONS.ZonesStack]: undefined
  [NAVIGATIONS.ReportsStack]: undefined

}

export type InnerBottomTabsProps<T extends keyof InnerBottomTabsParamList> = NativeStackScreenProps<InnerBottomTabsParamList, T>

const Tab = createBottomTabNavigator<InnerBottomTabsParamList>();

const BottomTabIcon = (route: any, focused: boolean, color: string, size: number) => {
  let style = {};
  const focusedRoute = getFocusedRouteNameFromRoute(route) ?? NAVIGATIONS.HubsStack;
  let iconName = FlagName.Israel;
  switch (route.name) {
    case NAVIGATIONS.ReportsStack:
    case NAVIGATIONS.RoomsStack:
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

export const InnerBottomTabsOptions: any = (props: ControlMenuScreenProps) => {
  const initialProps = TabScreenOptions(props);
  return {
    ...initialProps,
    tabBarIcon: ({focused, color, size}: any) => BottomTabIcon(props.route, focused, color, size),
  }
}

export const HubControlMenuScreenOptions = (props: any) => {
  const {navigation, route} = props;
  const handleBackButtonPress = () => {
    navigation.popToTop();
    // @ts-ignore
    navigation.goBack(null);
    navigate(NAVIGATIONS.HubsStack);
  };
  const params = route.params;
  return {
    ...InnerBottomTabsOptions,
    headerShown: true,
    title: params.hubId,
    headerLeft: () => <BackButton onPress={handleBackButtonPress}/>
  }
}

export const InnerBottomTabsExample = ({route}: any) => {
  const params = route?.params;

  return (
    <Tab.Navigator
      screenOptions={(p) => InnerBottomTabsOptions({...p, params})}
      initialRouteName={NAVIGATIONS.RoomsStack}>
      <Tab.Screen name={NAVIGATIONS.RoomsStack}
                  options={HubControlMenuScreenOptions}
                  initialParams={{...params}}
                  component={HubControlMenuScreen}/>
      <Tab.Screen name={NAVIGATIONS.ZonesStack}
                  initialParams={{...params}}
                  options={InnerBottomTabsOptions}
                  component={ReportsStack}/>
      <Tab.Screen
        name={NAVIGATIONS.ZonesStack}
        initialParams={{...params}}
        component={ZonesStack}/>
    </Tab.Navigator>
  );
};

