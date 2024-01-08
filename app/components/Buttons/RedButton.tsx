import {StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle} from "react-native";
import React from "react";
import {palette, spacing, typography} from "../../theme";

export type RedButtonProps = {
  title: string;
  disabled?: boolean;
  onPress: any;
}
export const RedButton = ({title, onPress, disabled}: RedButtonProps) => {
  return (<TouchableOpacity
    disabled={disabled}
    style={[styles.button, disabled ? $disabled : null]} onPress={onPress}>
    <Text style={[styles.title, disabled ? $disabled : null]}>{title}</Text>
  </TouchableOpacity>);
}

const $disabled = {
  color: palette.gray4,
  borderColor: palette.gray4,
}
const styles = StyleSheet.create({
  button: {
    borderWidth: 0.9,
    borderRadius: 8,
    borderColor: palette.orange,
    minWidth: 70,
  },
  title: {
    color: palette.orange,
    textAlign: 'center',
    paddingVertical: spacing.xxs,
    paddingHorizontal: spacing.xs,
    fontWeight: '300',
    fontSize: typography.fontSize.small
  }
});
