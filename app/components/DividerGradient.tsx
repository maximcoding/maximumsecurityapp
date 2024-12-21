import LinearGradient from "react-native-linear-gradient";
import React from "react";
import {$screenPadding} from "../shared/styles";
import {ViewStyle} from "react-native";

export interface DividerGradientProps {
    styles?: ViewStyle;
}

export const DividerGradient = ({styles}: DividerGradientProps) => {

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
            ...styles,
        }}/>)
}
