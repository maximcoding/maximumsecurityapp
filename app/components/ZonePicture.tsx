import {
  Image, ImageStyle,
  StyleSheet,
  TouchableOpacity, View, ViewStyle,
} from "react-native";
import React, {useEffect, useState} from "react";
import {Spinner} from "./Spinner";
import {IconName, ImageSvg} from "../assets";
import {$borderRadius, $shadowBlack} from "../shared/styles";
import {IconSvg} from "./IconSvg";
import {IconSize} from "../theme/sizing";
import {palette, spacing} from "../theme";
import {Zone} from "../types/zone";
import useZoneImage from "../hooks/useZoneImage";
import {responsiveSize} from "../utils/responsive";
import {ca} from "date-fns/locale";


export type ZonePictureProps = {
  style?: ImageStyle;
  placeholderStyle?: ViewStyle;
  disableUpload?: boolean;
  placeholderHeight?: number;
  placeholderWidth?: number;
  showCircle?: boolean;
  zone: Zone;
  showCamera?: boolean;
};

const WIDTH = 80;

export const ZonePicture = (props: ZonePictureProps) => {

  const {zone} = props;
  const {handleCameraShot, uri, isLoading} = useZoneImage(zone);

  const handleOnPress = () => {
    if (props.disableUpload) {
      return;
    }
    handleCameraShot();
  }

  const cameraIcon = (styles?: any) => {
    return (<View style={styles}>
      <IconSvg name={IconName.Camera}
               size={IconSize.Button}
               fillColor={palette.gray4}/></View>)
  }

  return (<TouchableOpacity
    style={styles.container}
    onPress={handleOnPress}>

    {uri && <View style={[styles.imageShadow]}>
      <Image style={[$image, props.style]} source={{uri}}/>
      {props.showCamera && cameraIcon($topLeft)}
    </View>}

    {!uri &&
      <View style={[styles.placeholder,
        props.placeholderStyle,
        isLoading ? {backgroundColor: palette.transparent} : {}]}>
        {isLoading && <Spinner/>}
        {!isLoading && cameraIcon(props.showCamera ? $topLeft: {})}
      </View>}

  </TouchableOpacity>)
}

const $topLeft = {position: 'absolute', top: spacing.sm, left: spacing.sm};

const $image = {
  borderRadius: $borderRadius,
  height: responsiveSize(40),
  width: responsiveSize(40),
} as ImageStyle;

const styles = StyleSheet.create({
  container: {
    minWidth: WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  },
  imageShadow: {
    backgroundColor: palette.black,
    shadowColor: palette.black, // Black shadow
    shadowOffset: {width: 0, height: -10}, // Offset shadow slightly downwards
    shadowOpacity: 0.5, // Set shadow opacity
    shadowRadius: 4, // Soften the shadow
    elevation: 5, // For Android API 28 and above
  },
  placeholder: {
    height: WIDTH,
    width: WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: $borderRadius,
    backgroundColor: palette.gray4,
  }
});
