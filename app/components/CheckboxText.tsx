import {CheckBox} from "@rneui/themed";
import {IconSize} from "../theme/sizing";
import {palette, spacing} from "../theme";
import {StyleSheet, TextStyle, TouchableOpacity} from "react-native";
import React from "react";
import {$textSmallGray} from "../shared/styles";
import {useTranslation} from "react-i18next";

export type CheckboxTextProps = {
  title: string;
  onPress: any;
  checked: boolean;
  textStyle?: TextStyle | TextStyle[];
  style?: TextStyle | TextStyle[];
}

export const CheckboxText = (props: CheckboxTextProps) => {

  const {title, onPress, checked, style, textStyle} = props;

  const {t} = useTranslation();

  return <TouchableOpacity onPress={onPress} style={[styles.rememberButton, style]}>
    <CheckBox
      checked={checked}
      onPress={onPress}
      size={IconSize.Button}
      containerStyle={styles.rememberContainer}
      textStyle={[styles.rememberMe, textStyle]}
      checkedColor={palette.green}
      title={t(title)}
      iconType="material-community"
      checkedIcon="checkbox-outline"
      uncheckedIcon={'checkbox-blank-outline'}
    />
  </TouchableOpacity>
}

const styles = StyleSheet.create({
  rememberButton: {
    flexDirection: 'row'
  },
  rememberMe: {
    ...$textSmallGray,
  },
  rememberContainer: {
    backgroundColor: palette.transparent,
    padding: 0,
    margin: 0,
    paddingBottom: spacing.xs,
  },
})
