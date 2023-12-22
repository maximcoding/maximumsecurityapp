import {StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle} from "react-native";
import React from "react";
import {palette, spacing, typography} from "../../theme";

export type RedButtonProps = {
  title: string;
  onPress: any;
}
export const RedButton = ({title, onPress}: RedButtonProps) => {
  return (<TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.title}>{title}</Text>
  </TouchableOpacity>);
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
