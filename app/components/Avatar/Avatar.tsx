import {
    Image,
    StyleSheet,
    TouchableOpacity, View,
} from "react-native";
import React from "react";
import {BorderGradient} from "../BorderGradient";
import {IconName, ImageSvg} from "../../assets";
import useCameraForUser from "../../hooks/useCameraForUser";
import {Spinner} from "../Spinner";
import {StatusCircle} from "./StatusCircle";
import {IconSvg} from "../IconSvg";
import {IconSize} from "../../theme/sizing";
import {palette} from "../../theme";


export type AvatarProps = {
    style?: any;
    disableUpload?: boolean;
    placeholderHeight?: number;
    placeholderWidth?: number;
    placeholderTop?: number;
    showCircle?: boolean;

};

const WIDTH = 70;

export const Avatar = (props: AvatarProps) => {

    const {handleCameraShot, uri, isLoading} = useCameraForUser();

    const handleOnPress = () => {
        if (props.disableUpload) {
            return;
        }
        handleCameraShot();
    }

    return (<TouchableOpacity
        style={styles.container}
        onPress={handleOnPress}>
        <BorderGradient style={[styles.gradientBorder, props.style]}>
            {uri && <Image style={styles.image} source={{uri}}/>}
            {props.showCircle && uri && <StatusCircle/>}
            {!uri && !isLoading && <ImageSvg.Photo
                style={[styles.uploadAvatar, props.placeholderTop && {top: props.placeholderTop}]}
                height={props.placeholderHeight || 100}
                width={props.placeholderWidth || 100}
            />}
        </BorderGradient>
        {isLoading && <Spinner/>}

    </TouchableOpacity>)
}


const styles = StyleSheet.create({
  container: {
    minWidth: WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  },
  uploadAvatar: {
    position: 'absolute',
    top: -10,
    alignContent: 'center',
    alignSelf: 'center',
  },
  gradientBorder: {
    height: 55,
    width: 55,
    borderRadius: 50, // <-- Outer Border Radius
  },
  loader: {
    position: 'absolute',
    alignSelf: 'center',
    minWidth: WIDTH,
    minHeight: WIDTH
  },
  image: {
    height: '100%',
    width: '100%',
    borderRadius: 50, // <-- Outer Border Radius
  }
});
