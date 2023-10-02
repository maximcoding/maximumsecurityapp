import {NAVIGATIONS, SCREENS} from "../../screens";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {getFocusedRouteNameFromRoute} from "@react-navigation/native";
import {spacing} from "../../theme";
import {palette} from "../../theme/themes";
import {useTranslation} from "react-i18next";
import {$headerBackTitleStyle, $headerTitleStyle} from "../../shared/styles";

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

export const TabTitle = (route: any, t: any) => {
  const focusedRoute = getFocusedRouteNameFromRoute(route) ?? ""
  switch (route.name) {
    case NAVIGATIONS.ControlMenuTabs:
      return route.name;
    default:
      return t(route.name);
  }
}

export const TabBarStyle = (route: any) => {
  return {
    height: 70,
    paddingBottom: spacing.xs,
    backgroundColor: palette.background,
    // color: palette.white,
    // borderRadius: 10,
    // borderWidth: 2,
    // borderColor: palette.disabled
  };
}
export const TabScreenOptions: any = ({descriptors, route}: any) => {
  const {t} = useTranslation();

  // const {options} = descriptors[route.key];
  // const label =
  //   options.tabBarLabel !== undefined
  //     ? options.tabBarLabel
  //     : options.title !== undefined
  //       ? options.title
  //       : route.name;
  return {
    headerShown: false,
    title: TabTitle(route, t),
    tabBarIcon: ({focused, color, size}: any) => TabIcon(route, focused, color, size),
    tabBarActiveTintColor: palette.primary,
    tabBarInactiveTintColor: palette.disabled,
    tabBarShowLabel: true,
    tabBarLabel: TabTitle(route, t),
    // tabBarLabelPosition: 'below-icon', // 'beside-icon'
    tabBarLabelStyle: {
      // borderRadius: 1,
      // height: 30,
      padding: spacing.xxs,
      // borderWidth: 1,
      // borderColor: palette.disabled,
      fontWeight: 'bold',
    },
    tabBarOnPress: () => {
      console.log('tabBarOnPress')
    },
    tabBarStyle: TabBarStyle(route),
    headerStyle: {
      backgroundColor: palette.background,
    },
    headerTransparent: false,
    headerTintColor: palette.background,
    headerBackTitleStyle: $headerBackTitleStyle,
    unmountOnBlur: true, // return to initial tab screen
    headerTitleStyle: $headerTitleStyle,
    // tabBarOptions: {
    //   activeTintColor: '#000',
    //   inactiveTintColor: '#ccc',
    // },
  };
}


