import {
  Image, ImageStyle,
  StyleSheet, SwitchComponent,
  TouchableOpacity, View, ViewStyle,
} from "react-native";
import React from "react";
import {Spinner} from "./Spinner";
import {IconName} from "../assets";
import {$borderRadius} from "../shared/styles";
import {IconSvg} from "./IconSvg";
import {IconSize} from "../theme/sizing";
import {palette, spacing} from "../theme";
import useCameraImage from "../hooks/useCameraImage";
import {responsiveSize} from "../utils/responsive";


export type ObjectPictureProps = {
  downloadUrl: string;
  style?: ImageStyle;
  placeholderStyle?: ViewStyle;
  disableUpload?: boolean;
  placeholderHeight?: number;
  placeholderWidth?: number;
  showCircle?: boolean;
  showCamera?: boolean;
};

const WIDTH = 80;

export const CameraImage = (props: ObjectPictureProps) => {

  const {disableUpload, downloadUrl} = props;

  const {shotAndUpload, uri, isLoading} = useCameraImage(downloadUrl);

  const handleOnPress = () => {
    if (!disableUpload) {
      downloadUrl && shotAndUpload && shotAndUpload(downloadUrl);
    }
  }

  const showPlaceHolder = () => {
    if (!uri) {
      return <View style={[styles.placeholder,
        props.placeholderStyle,
        isLoading ? {backgroundColor: palette.transparent} : {}]}>
        {isLoading && <Spinner/>}
        {!isLoading && cameraIcon(props.showCamera ? $topLeft : {})}
      </View>;
    }
  }

  const renderImage = () => {
    if (uri) {
      return <View style={[styles.imageShadow]}>
        <Image style={[$image, props.style]} source={{uri}}/>
        {props.showCamera && cameraIcon($topLeft)}
      </View>;
    }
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

    {renderImage()}

    {showPlaceHolder()}

  </TouchableOpacity>)
}

const $topLeft = {
  position: 'absolute',
  top: spacing.sm,
  left: spacing.sm
};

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
