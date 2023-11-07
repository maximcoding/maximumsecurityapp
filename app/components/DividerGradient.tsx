import LinearGradient from "react-native-linear-gradient";
import React from "react";
import {$screenPadding} from "../shared/styles";
import {spacing} from "../theme";

export const DividerGradient = () => {

  return (<LinearGradient
    start={{x: 1, y: 0}} end={{x: 0, y: 1}}
    colors={[
      'rgba(255, 255, 255, 0)',
      '#5C5D5F',
      'rgba(255, 255, 255, 0)'
    ]}
    style={{
      ...$screenPadding,
      height: 1,
    }}/>)
}
