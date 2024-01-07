import {$textSmallGray} from "../../../../../shared/styles";
import {palette, spacing} from "../../../../../theme";
import {Button} from "../../../../../components";
import React from "react";
import {StyleSheet, TextStyle, View, ViewStyle} from "react-native";

export interface SmallButtonProps {
  title: string;
  onPress: () => any;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const SmallButton = (props: SmallButtonProps) => {

  const {title, onPress, textStyle, style} = props;

  return (<View style={{marginRight: spacing.sm}}>
    <Button style={[styles.button, style]}
            title={title}
            textStyle={[styles.text, textStyle]}
            onPress={onPress}/>
  </View>)
}

const styles = StyleSheet.create({
  button: {
    width: 'auto',
    height: 'auto',
    padding: spacing.xxs,
  },
  text: {
    ...$textSmallGray,
    color: palette.blackLight
  }
})
