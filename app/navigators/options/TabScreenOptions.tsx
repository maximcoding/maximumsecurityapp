import {NAVIGATIONS} from "../../screens";
import {getFocusedRouteNameFromRoute} from "@react-navigation/native";
import {palette} from "../../theme/themes";
import {useTranslation} from "react-i18next";
import {$headerBackButtonStyle, $pageTitle, $tabBarLabelStyle} from "../../shared/styles";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";

const BottomTabIcon = (route: any, focused: boolean, defaultColor: string, size: number) => {
  let iconName = null;
  let color = focused ? palette.white : palette.disabled;
  const focusedRoute = getFocusedRouteNameFromRoute(route) ?? NAVIGATIONS.DevicesStack;
  switch (route.name) {
    case NAVIGATIONS.RoomsStack:
      iconName = IconName.Rooms;
      break;
    case NAVIGATIONS.DevicesStack:
      iconName = IconName.Plus;
      break;
    case NAVIGATIONS.NotificationStack:
      iconName = IconName.Bell;
      break;
    case NAVIGATIONS.SettingsStack:
      iconName = IconName.Youtube;
      break;
  }
  return (<IconSvg
    name={iconName}
    size={size}
    color={color}
  />)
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
    // paddingBottom: spacing.md,
    backgroundColor: palette.background,
    // borderRadius: 10,
    borderWidth: 0,
    borderColor: palette.disabled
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
    tabBarIcon: ({focused, color, size}: any) => BottomTabIcon(route, focused, color, size),
    tabBarActiveTintColor: palette.primary,
    tabBarInactiveTintColor: palette.disabled,
    tabBarShowLabel: false,
    tabBarLabel: TabTitle(route, t),
    // tabBarLabelPosition: 'below-icon', // 'beside-icon'
    tabBarLabelStyle: $tabBarLabelStyle,
    tabBarOnPress: () => {
      console.log('tabBarOnPress')
    },
    tabBarStyle: TabBarStyle(route),
    headerStyle: {
      backgroundColor: palette.background,
    },
    headerTransparent: false,
    headerTintColor: palette.background,
    headerBackTitleStyle: $headerBackButtonStyle,
    unmountOnBlur: true, // return to initial tab screen
    headerTitleStyle: $pageTitle,
    // tabBarOptions: {
    //   activeTintColor: '#000',
    //   inactiveTintColor: '#ccc',
    // },
  };
}


