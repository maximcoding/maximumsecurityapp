import {
  Image,
  StyleSheet,
  TouchableOpacity, View,
} from "react-native";
import React from "react";
import {BorderGradient} from "../BorderGradient";
import {ImageSvg} from "../../assets";
import useCameraForUser from "../../hooks/useCameraForUser";
import {Spinner} from "../Spinner";
import {StatusCircle} from "./StatusCircle";


export type AvatarProps = {
  style?: any;
  disableUpload?: boolean;
  placeholderHeight?: number;
  placeholderWidth?: number;
  showCircle?: boolean

};

const WIDTH = 70;
export const Avatar = (props: AvatarProps) => {

  const {handleCameraShot, uri, isLoading} = useCameraForUser();

  if (isLoading && !uri && props.showCircle) {
    return <View style={{width: WIDTH}}>
      <Spinner style={styles.loader}/>
    </View>
  }

  const handleOnPress = () => {
    if (props.disableUpload) {
      return;
    }
    handleCameraShot();
  }

  return (<TouchableOpacity
    style={styles.container}
    onPress={handleOnPress}>
    {uri && <BorderGradient style={[styles.gradientBorder, props.style]}>
      <Image style={styles.image} source={{uri}}/>
      {props.showCircle && <StatusCircle/>}
    </BorderGradient>}

    {!uri && <ImageSvg.Photo
      style={styles.uploadAvatar}
      height={props.placeholderHeight || 100}
      width={props.placeholderWidth || 100}
    />}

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
    flexDirection: 'row',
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
