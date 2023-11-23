import {palette, spacing} from "../../../../theme";
import {$textSmallGray} from "../../../../shared/styles";
import {AllHubDevices} from "./AllHubDevices";
import {Partitions} from "./Partitions";
import React from "react";
import {TextStyle, ViewStyle} from "react-native";
import {TabsView} from "../../../Auth/TabsView";
import {SCREENS} from "../../../index";

export const HubTabs = (props: any) => {

  const tabScreens = [
    {
      key: 'first',
      title: SCREENS.AllDevices,
      component: AllHubDevices,
    },
    {
      key: 'second',
      title: SCREENS.Partitions,
      component: Partitions,
    },
  ];

  return (
    <TabsView
      tabProps={{
        ...props,
        tabBarStyle: $tabBarStyle,
        buttonStyle: $buttonStyle,
        buttonStyleText: $text,
        activeButtonTextStyle: $activeText,
        activeButtonStyle: $activeButtonStyle,
      }}
      tabScreens={tabScreens}/>)
}


const $text: TextStyle = {
  ...$textSmallGray,
  color: palette.gray2
};
const $activeText: TextStyle = {
  ...$text,
  color: palette.white
};
const $tabBarStyle: ViewStyle = {
  marginTop: spacing.xs,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
};
const $buttonStyle: ViewStyle = {
  // flex: 1,
  alignItems: 'center',
  marginHorizontal: spacing.md,
  paddingVertical: spacing.xxxs,
  maxWidth: 100
};
const $activeButtonStyle: TextStyle = {
  ...$buttonStyle,
  borderBottomWidth: 1,
  borderColor: palette.white
};
