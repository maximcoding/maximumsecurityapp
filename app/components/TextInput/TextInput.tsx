import React from "react";
import {useTranslation} from "react-i18next";
import {ViewStyle, TextInput as ReactTextInput, TextStyle} from "react-native";
import {palette} from "../../theme";
import {$borderRadius} from "../../shared/styles";
import {isRTL} from "../../i18n";
import {spacing} from "../../theme";


export type TextInputProps = {
  style?: TextStyle | TextStyle[];
  placeholder?: string;
  placeholderTextColor?: string;
  value?: string;
  onChange?: (value: string) => void;
  onValidation?: (isValid: boolean) => void;
  [x: string]: any;
}

export const TextInput = (props: TextInputProps) => {
  const {style, placeholder, placeholderTextColor, value, onChange, ...other} = props;
  const {t} = useTranslation();

  const validate = (value) => {
    const {pattern} = props;
    if (!pattern) return true;
    // string pattern, one validation rule
    if (typeof pattern === 'string') {
      const condition = new RegExp(pattern, 'g');
      return condition.test(value);
    }
    // array patterns, multiple validation rules
    if (typeof pattern === 'object') {
      const conditions = pattern.map(rule => new RegExp(rule, 'g'));
      return !conditions.map(condition => condition.test(value)).includes(false);
    }
  }

  const handleTextChange = (value) => {
    const {onChange, onValidation} = props;
    const isValid = validate(value);
    onValidation && onValidation(isValid);
    onChange && onChange(value);
  }

  return (
    <ReactTextInput
      style={[$style, style]}
      value={value}
      textAlign={isRTL ? "right" : "left"}
      underlineColorAndroid="transparent"
      clearButtonMode={"while-editing"}
      placeholderTextColor={placeholderTextColor || palette.gray2}
      placeholder={t(placeholder || '')}
      onChangeText={handleTextChange}
      {...other}
    />)
}

const $style: TextStyle = {
  opacity: 0.8,
  paddingTop: spacing.md,
  paddingBottom: spacing.xxs,
  color: palette.black,
  backgroundColor: 'transparent',
  borderColor: palette.gray4,
  borderBottomWidth: 0.7,
  borderRadius: $borderRadius,
}
