import {fontSize, palette} from "../../theme";
import {TextInput} from "./TextInput";
import {StyleSheet, TextStyle, View, ViewStyle} from "react-native";
import React from "react";
import {$buttonStyle} from "../Buttons/Button";
import {spacing} from "../../theme";
import {IconName} from "../../assets";
import {IconSvg} from "../IconSvg";
import {$borderRadius, $textWhite} from "../../shared/styles";

export type SearchItemProps = {
  placeholder?: string;
  inputStyle?: TextStyle;
  placeholderColor?: string;
  containerStyle?: TextStyle;
  iconStyle?: TextStyle;
  iconSize?: number;
  onChange: (item: string) => any;
}

export const SearchItem = (props: SearchItemProps) => {

  const {placeholder, placeholderColor, inputStyle, iconStyle, containerStyle, onChange} = props;

  return (<View style={[styles.container, containerStyle]}>
    <View style={styles.icon}>
      <IconSvg name={IconName.SearchSmall}
               fillColor={palette.gray2}
               color={palette.gray4}/>
    </View>
    <TextInput
      onChange={(item: any) => onChange(item)}
      style={styles.input}
      placeholderTextColor={placeholderColor || palette.gray2}
      placeholder={placeholder || 'search'}/>
  </View>)
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: $borderRadius,
    backgroundColor: palette.gray3,
    justifyContent: 'center',
    paddingLeft: spacing.xs,
  },
  icon: {
    paddingTop: spacing.xxs,
    padding: spacing.xxs,
  },
  input: {
    flex: 1,
    color: palette.white,
    fontSize: fontSize.normal,
    paddingLeft: spacing.xs,
    paddingBottom: spacing.xs,
    paddingTop: spacing.xs,
    borderBottomWidth: 0,
  }
})

