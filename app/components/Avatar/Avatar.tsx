import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Easing,
  Image, ImageStyle, PanResponder,
  StyleSheet,
  TouchableOpacity,
  View, ViewStyle
} from "react-native";
import React, {useEffect, useRef, useState} from "react";
import {BorderGradient} from "../BorderGradient";
import {ImageSvg} from "../../assets";
import userUserImage from "../../hooks/userUserImage";
import {palette} from "../../theme";
import {Spinner} from "../Spinner";


export const StatusCircle = () => {
  const {sequence, timing, Value} = Animated;
  const animatedRotate = useRef(new Value(0)).current;

  const interpolateRotating = animatedRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const animatedStyle = {
    transform: [{
      rotateZ: interpolateRotating
    }]
  };

  const animate = () => {
    sequence([
      timing(animatedRotate, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
        easing: Easing.bezier(0.86, 0.0, 0.07, 1.0)
      })
    ]).start();
  }

  useEffect(() => {
    animate();
  }, []);

  return (
    <Animated.View style={[styles.animatedView, animatedStyle]}>
      <View style={styles.circle}></View>
    </Animated.View>
  );
}

export type AvatarProps = {
  style?: any;
  disableUpload?: boolean;
  placeholderHeight?: number;
  placeholderWidth?: number;
  showCircle?: boolean
};
export const Avatar = (props: AvatarProps) => {

  const {handleCameraShot, uri, isLoading} = userUserImage();

  if (isLoading) {
    return <Spinner style={styles.loader}/>
  }

  const handleOnPress = () => {
    if (props.disableUpload) {
      return;
    }
    handleCameraShot();
  }

  const renderAvatar = () => <BorderGradient style={[styles.gradientBorder, props.style]}>
    <Image style={styles.image} source={{uri}}/>
    {props.showCircle && <StatusCircle/>}
  </BorderGradient>;

  const renderPlaceholder = () => <ImageSvg.Photo
    style={styles.uploadAvatar}
    height={props.placeholderHeight || 85}
    width={props.placeholderWidth || 85}
  />;

  return (<TouchableOpacity onPress={handleOnPress}>
    {uri ? renderAvatar() : renderPlaceholder()}
  </TouchableOpacity>)
}


const styles = StyleSheet.create({
  uploadAvatar: {
    alignContent: 'center',
    alignSelf: 'center',
  },
  animatedView: {
    borderRadius: 50,
    position: 'absolute',
    zIndex: 1,
    height: 50,
    width: 50,
  },
  circle: {
    backgroundColor: palette.green,
    position: 'absolute',
    bottom: 0,
    right: 2,
    borderRadius: 20,
    height: 10,
    width: 10
  },
  imagePlaceholder: {
    alignSelf: 'center',
    height: '100%'
  },
  gradientBorder: {
    height: 54,
    width: 54,
    borderRadius: 50, // <-- Outer Border Radius
  },
  loader: {
    justifyContent: 'center',
    alignSelf: 'center',
    width: 54,
    height: 54
  },
  image: {
    height: '100%',
    width: '100%',
    borderRadius: 50, // <-- Outer Border Radius
  }
});
