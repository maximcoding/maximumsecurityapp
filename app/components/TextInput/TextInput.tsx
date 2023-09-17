import React from "react";
import {useTranslation} from "react-i18next";
import {ViewStyle, TextInput as ReactTextInput, TextStyle} from "react-native";
import {spacing} from "../../theme";
import {palette} from "../../theme/themes";


export interface InputProps {
  style?: ViewStyle;
  placeholder?: string;
  placeholderTextColor?: string;
  value?: string;
  onChange?: (value: string) => void;

  [x: string]: any;
}

export const TextInput: React.FC<InputProps> = ({
                                                  style,
                                                  placeholder,
                                                  placeholderTextColor,
                                                  value,
                                                  onChange,
                                                  ...other
                                                }) => {
  const {t} = useTranslation();
  return (
    <ReactTextInput
      style={{...$style, ...style}}
      value={value}
      placeholderTextColor={placeholderTextColor || palette.placeholder}
      placeholder={t(placeholder)}
      onChangeText={onChange}
      {...other}
    />)
}

const $style: TextStyle = {
  paddingVertical: spacing.md,
  paddingHorizontal: spacing.sm,
  margin: spacing.xs,
  color: palette.placeholder,
  backgroundColor: palette.input,
  borderColor: palette.borderColor,
  borderWidth: 1,
  borderRadius: 5,
}
