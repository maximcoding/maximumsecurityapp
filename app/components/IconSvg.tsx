import * as React from "react"
import {
  ImageStyle,
  TouchableOpacityProps, View,
  ViewStyle,
} from "react-native"
import {FlagName, IconName, ImageName, AppIcon} from "../assets";
import {palette} from "../theme";

interface IconSvgProps extends TouchableOpacityProps {
  name: IconName | ImageName | FlagName;
  width?: number;
  height?: number;
  strokeWidth?: number
  fillColor?: string;
  color?: string // An optional tint color for the icon
  size?: number // An optional size for the icon. If not provided, the icon will be sized to the icon's resolution
  style?: ViewStyle | ViewStyle[]; // Style overrides for the icon image
  onPress?: TouchableOpacityProps["onPress"] // An optional function to be called when the icon is pressed
}

export const IconSvg = (props: IconSvgProps) => {
  const {name, color, height, width, fillColor, size, style, strokeWidth} = props
  const Icon = name ? AppIcon[name] : AppIcon[FlagName.Israel];
  if (height && width) {
    <View style={style}>
      return (<Icon
      height={height}
      width={width}
      fill={fillColor || palette.black}
      stroke={color || palette.white}
      strokeWidth={strokeWidth || 2}/>)
    </View>
  }
  return (<View style={style}>
    <Icon fill={fillColor || palette.black} stroke={color} strokeWidth={strokeWidth || 2}/>
  </View>)
}

const $imageStyle: ImageStyle = {
  resizeMode: "contain",
}


