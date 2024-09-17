import {fontSize, palette, spacing} from "../../../../theme";
import {$textSmallGray, $textWhite} from "../../../../shared/styles";
import {AllDevices} from "./AllDevices/AllDevices";
import {Partitions} from "./Partitions";
import React from "react";
import {TextStyle, View, ViewStyle} from "react-native";
import {SCREENS} from "../../../index";
import {TabsView} from "../../../../components/TabsView/TabsView";
import {Loader} from "../../../../components/Loader.tsx";
import {useLogin} from "../../../../hooks/useLogin.tsx";

export const HubTabs = (props) => {

    const tabScreens = [
        {
            key: 'first',
            title: SCREENS.AllDevices,
            component: AllDevices
        },
        {
            key: 'second',
            title: SCREENS.Partitions,
            component: Partitions
        },
    ];


    const styles = {
        tabBarStyle: $tabBarStyle,
        buttonStyle: $buttonStyle,
        buttonStyleText: $text,
        activeButtonTextStyle: $activeText,
        activeButtonStyle: $activeButtonStyle
    }

    return (
        <TabsView
            tabProps={{
                ...props,
                ...styles,
            }}
            tabScreens={tabScreens}/>)
}

const $text: TextStyle = {
    ...$textSmallGray,
    fontSize: fontSize.normal,
    letterSpacing: 0.37,
    color: palette.gray2
};
const $activeText: TextStyle = {
    ...$text,
    color: palette.white
};
const $tabBarStyle: ViewStyle = {
    alignItems: 'center',
    justifyContent: 'center',
};
const $buttonStyle: ViewStyle = {
    marginHorizontal: spacing.lg,
    paddingVertical: spacing.xxxs,
};
const $activeButtonStyle: TextStyle = {
    ...$buttonStyle,
    borderBottomWidth: 1,
    borderColor: palette.white
};
