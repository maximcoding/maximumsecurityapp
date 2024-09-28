import {NAVIGATIONS} from "../../screens";
import {getFocusedRouteNameFromRoute} from "@react-navigation/native";
import {palette} from "../../theme";
import {useTranslation} from "react-i18next";
import {$backButtonStyle, $pageTitle, $tabBarLabelStyle} from "../../shared/styles";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import React from "react";
import {View} from "react-native";

const BottomTabIcon = (route: any, focused: boolean, defaultColor: string, size: number) => {


    let iconName = null;
    let color = focused ? palette.white : palette.gray2;
    const focusedRoute = getFocusedRouteNameFromRoute(route) ?? NAVIGATIONS.HubsStack;
    switch (route.name) {
        case NAVIGATIONS.RoomsStack:
            iconName = IconName.Rooms;
            break;
        case NAVIGATIONS.HubsStack:
            iconName = IconName.Plus;
            break;
        case NAVIGATIONS.AlertsStack:
            iconName = IconName.Bell;
            break;
        case NAVIGATIONS.YoutubeStack:
            iconName = IconName.Youtube;
            break;
    }

    return (<View>
        <IconSvg
            name={iconName}
            size={size}
            color={color}
        />
    </View>)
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
        height: 100,
        // paddingBottom: spacing.md,
        backgroundColor: palette.black,
        // borderRadius: 10,
        borderTopWidth: 0,
        borderWidth: 0,
        elevation: 0,
        borderColor: palette.gray2
    };
}
export const TabScreenOptions: any = (props: any) => {
    const {descriptors, route} = props;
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
        tabBarActiveTintColor: palette.green,
        tabBarInactiveTintColor: palette.gray2,
        tabBarShowLabel: false,
        tabBarLabel: TabTitle(route, t),
        // tabBarLabelPosition: 'below-icon', // 'beside-icon'
        tabBarLabelStyle: $tabBarLabelStyle,
        tabBarOnPress: () => {
        },
        tabBarHideOnKeyboard: true,
        tabBarStyle: TabBarStyle(route),
        headerStyle: {
            backgroundColor: palette.black,
        },
        headerTransparent: false,
        headerTintColor: palette.black,
        headerBackTitleStyle: $backButtonStyle,
        unmountOnBlur: true, // return to initial tab screen
        headerTitleStyle: $pageTitle,
        // tabBarOptions: {
        //   activeTintColor: '#000',
        //   inactiveTintColor: '#ccc',
        // },
    };
}


