import LinearGradient from "react-native-linear-gradient";
import {palette} from "../theme";
import {StyleSheet, TextStyle, View, ViewStyle} from "react-native";
import React from "react";

export type BorderGradientProps = {
  borderWidth?: number;
  style: ViewStyle | ViewStyle[];
  children: any;
};

export const BorderGradient = (props: BorderGradientProps) => {

  const DEFAULT_BORDER_WIDTH = 2;

  return (
    <>
      <LinearGradient
        colors={[palette.blue, palette.green]}
        start={{x: 0, y: 1}}
        end={{x: 0, y: 0}}
        style={[styles.container, props.style]}>
        <View style={{
          margin: props.borderWidth || DEFAULT_BORDER_WIDTH
        }}>
          {props.children}
        </View>
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 100,
    width: 100,
  },
  innerContainer: {
    borderRadius: 50, // <-- Inner Border Radius
    backgroundColor: palette.white,
    justifyContent: 'center',
  }
})

