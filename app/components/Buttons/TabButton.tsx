import {Animated, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import React from "react";
import {$textSmallGray} from "../../shared/styles";
import {palette, spacing} from "../../theme";
import {NavigationState} from "react-native-tab-view/lib/typescript/src/types";

export type TabButtonProps = {
  navigationState: NavigationState<any>,
  selectedIndex: number,
  onPress: (i: number) => any,
  t?: any,
  tabBarStyle: ViewStyle[] | ViewStyle;
  buttonStyle: ViewStyle[] | ViewStyle;
  buttonStyleText: TextStyle[] | TextStyle;
  activeButtonStyle: ViewStyle[] | ViewStyle;
  activeButtonTextStyle: TextStyle[] | TextStyle;
}

export const TabButton = (props: TabButtonProps) => {
  const {
    navigationState,
    selectedIndex,
    onPress,
    t,
    tabBarStyle,
    buttonStyle,
    buttonStyleText,
    activeButtonStyle,
    activeButtonTextStyle
  } = props;

  const {routes} = navigationState;

  const isSelected = (i) => i === selectedIndex;

  const renderButton = (i, title) => (<TouchableOpacity
    key={i}
    style={isSelected(i) ? [$activeButtonStyle, activeButtonStyle] : [$buttonStyle, buttonStyle]}
    onPress={() => onPress(i)}>
    <Animated.Text
      style={isSelected(i) ? [$activeText, activeButtonTextStyle] : [$text, buttonStyleText]}>{t(title)}</Animated.Text>
  </TouchableOpacity>);

  const TabBar = () => <View style={[$tabBarStyle, tabBarStyle]}>
    {routes?.map((route, i) => renderButton(i, route.title))}
  </View>;

  return <TabBar/>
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
  // maxWidth: 90
};
const $activeButtonStyle: TextStyle = {
  ...$buttonStyle,
  borderBottomWidth: 1,
  borderColor: palette.white
};
