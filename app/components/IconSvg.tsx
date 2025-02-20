import * as React from "react";
import {
    ImageStyle,
    TouchableOpacityProps,
    View,
    ViewStyle,
} from "react-native";
import {FlagName, IconName, ImageName, AppIcon} from "../assets";
import {palette} from "../theme";

interface IconSvgProps extends TouchableOpacityProps {
    name: IconName | ImageName | FlagName;
    width?: number;
    height?: number;
    strokeWidth?: number;
    fillColor?: string;
    color?: string;
    size?: number;
    style?: ViewStyle | ViewStyle[];
    onPress?: TouchableOpacityProps["onPress"];
}

export const IconSvg = (props: IconSvgProps) => {
    const {name, color, height, width, fillColor, size, style, strokeWidth} = props;
    const Icon = name ? AppIcon[name] : AppIcon[FlagName.Israel];

    if (typeof Icon !== 'function') {
        console.error(`Icon ${name} is not a valid React component`);
        return null;
    }

    if (height && width) {
        return (
            <View style={style}>
                <Icon
                    height={height}
                    width={width}
                    fill={fillColor || palette.black}
                    stroke={color || palette.white}
                    strokeWidth={strokeWidth || 2}
                />
            </View>
        );
    }

    return (
        <View style={style}>
            <Icon
                fill={fillColor || palette.black}
                stroke={color}
                strokeWidth={strokeWidth || 2}
            />
        </View>
    );
};

const $imageStyle: ImageStyle = {
    resizeMode: "contain",
};
