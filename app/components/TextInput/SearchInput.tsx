import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {palette} from "../../theme/themes";
import {IconSize} from "../../theme/sizing";
import {TextInput} from "./TextInput";
import {TextStyle, View, ViewStyle} from "react-native";
import React from "react";
import {$buttonStyle, $buttonTextStyle} from "../Button/Button";
import {spacing} from "../../theme";
import {normalize} from "@rneui/themed";

export type SearchInputProps = {
  placeholder?: string;
  inputStyle?: TextStyle;
  placeholderColor?: string;
  containerStyle?: TextStyle;
  iconStyle?: TextStyle;
  iconSize?: number;
  onChange: (item: string) => any;
}

export const SearchInput = (props: SearchInputProps) => {

  const {placeholder, placeholderColor, inputStyle, iconStyle, containerStyle, onChange} = props;

  return (<View style={[$searchContainer, containerStyle]}>
    <Icon name="search"
          color={palette.black}
          type={IconType.Feather}
          style={{...$searchIcon, ...iconStyle}}/>
    <TextInput
      onChange={(item: any) => onChange(item)}
      style={{...$searchInput}}
      placeholderTextColor={placeholderColor || palette.placeholder}
      placeholder={placeholder || 'search'}/>
  </View>)
}

const $searchContainer: ViewStyle = {
  ...$buttonStyle,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  alignContent: 'center',
  backgroundColor: palette.searchInput,
  paddingLeft: spacing.xs,
  paddingTop: 0,
}

const $searchIcon: TextStyle = {
  paddingTop: 18,
  padding: spacing.xxs,
  fontSize: normalize(20)
}

const $searchInput: TextStyle = {
  ...$buttonTextStyle,
  flex: 1,
  height: 44,
  borderBottomWidth: 0,
}
