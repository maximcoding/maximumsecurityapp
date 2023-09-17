import {SafeAreaView, View, ViewStyle} from "react-native";
import React from "react";
import {colors, spacing} from "../theme";
import {palette} from "../theme/themes";

export interface ScreenContainerProps {
  style?: ViewStyle;
  children: any;
}

export const Screen: React.FC<ScreenContainerProps> = ({style, children}) => {
  return (<View style={[style$, style]}>{children}</View>)
}

const style$: ViewStyle = {
  flex: 1,
  flexDirection: 'column',
  justifyContent: "center",
  paddingHorizontal: spacing.xs,
  backgroundColor: palette.background
};
