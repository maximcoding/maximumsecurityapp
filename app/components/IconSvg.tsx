import * as React from "react"
import {
  ImageStyle,
  TouchableOpacityProps,
  ViewStyle,
} from "react-native"
import {FlagName, IconName, ImageName, AppIcon} from "../assets";
import {palette} from "../theme";

interface IconSvgProps extends TouchableOpacityProps {
  name: IconName | ImageName | FlagName;
  width?: number;
  height?: number;
  color?: string // An optional tint color for the icon
  size?: number // An optional size for the icon. If not provided, the icon will be sized to the icon's resolution
  style?: ViewStyle; // Style overrides for the icon image
  onPress?: TouchableOpacityProps["onPress"] // An optional function to be called when the icon is pressed
}

export const IconSvg = (props: IconSvgProps) => {
  const {name, color, size, style} = props
  const Icon = name ? AppIcon[name] : AppIcon[FlagName.Israel];
  return (<Icon fill={palette.black} stroke={color} strokeWidth={2}/>)
}

const $imageStyle: ImageStyle = {
  resizeMode: "contain",
}


