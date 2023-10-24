import React from "react";
import {useTranslation} from "react-i18next";
import {ViewStyle, TextInput as ReactTextInput, TextStyle} from "react-native";
import {palette} from "../../theme/themes";
import {$borderRadius, $textStyle} from "../../shared/styles";
import {isRTL} from "../../i18n";
import {fontSize, spacing} from "../../theme";


export type TextInputProps = {
  style?: ViewStyle;
  placeholder?: string;
  placeholderTextColor?: string;
  value?: string;
  onChange?: (value: string) => void;

  [x: string]: any;
}

export const TextInput = (props: TextInputProps) => {
  const {style, placeholder, placeholderTextColor, value, onChange, ...other} = props;
  const {t} = useTranslation();
  return (
    <ReactTextInput
      style={{...$style, ...style}}
      value={value}
      textAlign={isRTL ? "right" : "left"}
      underlineColorAndroid="transparent"
      clearButtonMode={"while-editing"}
      placeholderTextColor={placeholderTextColor || palette.placeholder}
      placeholder={t(placeholder || '')}
      onChangeText={onChange}
      {...other}
    />)
}

const $style: TextStyle = {
  opacity: 0.8,
  paddingTop: spacing.md,
  paddingBottom: spacing.xxs,
  color: palette.textDark,
  backgroundColor: 'transparent',
  borderColor: palette.borderColor,
  borderBottomWidth: 1,
  borderRadius: $borderRadius,
}
