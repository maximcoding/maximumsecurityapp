import {TextStyle, ViewStyle} from "react-native";
import React from "react";
import {spacing} from "../theme";
import {ListItemValueButton} from "./ListItemValueButton";
import {$headerBackButtonStyle} from "../shared/styles";

interface HeaderRightButtonProps {
  iconName: string;
  title: string;
  onPress: any;
  navigation?: any;
  route?: any;
}

export const ScreenRightButton = (props: HeaderRightButtonProps) => {

  return (<ListItemValueButton style={$button} {...props} />)
  // <TouchableOpacity style={$button} onPress={props.onPress}>
  //   <Text style={$backButtonStyle}>{props.title}</Text>
  //   <SimpleLineIcon name={props.iconName} color={palette.icon} size={IconSize.ListItem}/>
  // </TouchableOpacity>
};

const $button: TextStyle = {
  paddingRight: spacing.md,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  ...$headerBackButtonStyle,
}

