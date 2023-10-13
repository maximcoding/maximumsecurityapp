import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {palette} from "../../theme/themes";
import {IconSize} from "../../theme/sizing";
import {TextInput} from "./TextInput";
import {TextStyle, View, ViewStyle} from "react-native";
import React from "react";
import {$buttonStyle, $buttonTextStyle} from "../Button/Button";
import {spacing} from "../../theme";

export type SearchInputProps = {
  placeholder: string;
  onChange: (item: string) => any;
}

export const SearchInput = (props: SearchInputProps) => {

  const {placeholder, onChange} = props;

  return (<View style={$button}>
    <Icon name="search"
          color={palette.black}
          type={IconType.Feather}
          style={$icon}
          size={IconSize.RoundButton}/>
    <TextInput
      onChange={(item: any) => onChange(item)}
      style={$input}
      placeholderTextColor={palette.placeholder}
      placeholder={placeholder}/>
  </View>)
}

const $button: ViewStyle = {
  ...$buttonStyle,
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: palette.input,
}

const $icon: TextStyle = {
  paddingHorizontal: spacing.xs,
  fontSize: IconSize.RoundButton
}

const $input: TextStyle = {
  ...$buttonTextStyle,
  padding: 0,
  margin: 0,
  height: 40,
  flex: 1,
  backgroundColor: palette.input,
  borderBottomWidth: 0
}
