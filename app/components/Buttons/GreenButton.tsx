import {StyleSheet, Text, TouchableOpacity} from "react-native";
import React from "react";
import {palette, spacing, typography} from "../../theme";

export type GreenButtonProps = {
  title: string;
  onPress: any;
}

export const GreenButton = ({title, onPress}: GreenButtonProps) => {
  return (<TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.title}>{title}</Text>
  </TouchableOpacity>);
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 0.9,
    borderRadius: 8,
    backgroundColor: palette.green,
    borderColor: palette.green,
    minWidth: 70,
    maxWidth: 80
  },
  title: {
    color: palette.black,
    textAlign: 'center',
    paddingVertical: spacing.xxs,
    paddingHorizontal: spacing.xs,
    fontWeight: '400',
    fontSize: typography.fontSize.small
  }
});
