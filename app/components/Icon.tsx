import * as React from "react"
import {
  ImageStyle,
  StyleProp, Text,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from "react-native"

export type IconTypes = keyof typeof iconRegistry

interface IconProps extends TouchableOpacityProps {
  icon: IconTypes // The name of the icon
  color?: string // An optional tint color for the icon
  size?: number // An optional size for the icon. If not provided, the icon will be sized to the icon's resolution
  style?: StyleProp<ImageStyle> // Style overrides for the icon image
  containerStyle?: StyleProp<ViewStyle> // Style overrides for the icon container
  onPress?: TouchableOpacityProps["onPress"] // An optional function to be called when the icon is pressed
}

export function Icon(props: IconProps) {
  const {icon, color, size, style} = props

  return (
    <View>
      <Text>Icon should be here</Text>
      {/*<Image*/}
      {/*  style={[*/}
      {/*    $imageStyle,*/}
      {/*    color && {tintColor: color},*/}
      {/*    size && {width: size, height: size},*/}
      {/*    $imageStyleOverride,*/}
      {/*  ]}*/}
      {/*  source={iconRegistry[icon]}*/}
      {/*/>*/}
    </View>
  )
}

export const iconRegistry = {
  // back: require("../../assets/icons/back.png"),
}

const $imageStyle: ImageStyle = {
  resizeMode: "contain",
}


