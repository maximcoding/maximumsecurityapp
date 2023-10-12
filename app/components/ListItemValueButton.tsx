import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {palette} from "../theme/themes";
import {Text, TextStyle, TouchableOpacity, ViewStyle} from "react-native";
import React from "react";
import {useTranslation} from "react-i18next";
import {$textIconItem, $buttonTextStyle, $textStyle, $headerBackTitleStyle, $headerTitleStyle} from "../shared/styles";
import {IconSize} from "../theme/sizing";
import {ListItemSubtitle} from "./ListItemSubTitle";
import {spacing} from "../theme";

export interface IShareButton {
  title?: string;
  iconName: string;
  disabled?: boolean;
  onPress: () => void;
  color?: string;
  style?: TextStyle;
}

export const ListItemValueButton = ({style, title, iconName, disabled, onPress, color}: IShareButton) => {
  const {t} = useTranslation();
  const handleOnPress = () => {
    onPress();
  }
  return (<TouchableOpacity style={[$button, style]} onPress={handleOnPress}>
    <ListItemSubtitle style={[disabled ? $textDisabled : {...$text, color: color || $text.color}]}
                      title={t(title)}/>
    <SimpleLineIcon name={iconName} color={disabled ? palette.disabled : color || palette.icon}
                    size={IconSize.ListItem}/>
  </TouchableOpacity>)
}


const $button: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
}

const $text: TextStyle = {
  paddingHorizontal: spacing.xs,
  textAlign: 'center',
  ...$headerBackTitleStyle,
}

const $textDisabled: TextStyle = {
  ...$text,
  color: palette.disabled,
}
