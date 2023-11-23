import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Easing,
  Image, PanResponder,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import React, {useEffect, useRef, useState} from "react";
import {BorderGradient} from "../BorderGradient";
import {ImageSvg} from "../../assets";
import userUserImage from "../../hooks/userUserImage";
import {palette} from "../../theme";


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
    <Animated.View
      style={[{
        borderRadius: 50,
        position: 'absolute',
        zIndex: 1,
        height: 50,
        width: 50,
      }, animatedStyle]}
    >
      <View style={{
        backgroundColor: palette.green,
        position: 'absolute',
        bottom: 0,
        right: 2,
        borderRadius: 20,
        height: 10,
        width: 10
      }}></View>
    </Animated.View>
  );
}

export type AvatarProps = {
  style?: any;
  hideCircle?: boolean
};
export const Avatar = (props: AvatarProps) => {

  const {isLoading, handleCameraShot, uri} = userUserImage();
  if (isLoading) {
    return <ActivityIndicator size={35} style={[styles.loader]}/>
  }

  const renderAvatar = () => <BorderGradient style={[styles.gradientBorder, props.style]}>
    <Image style={styles.image} source={{uri}}/>
    {!props.hideCircle && <StatusCircle/>}
  </BorderGradient>;

  const renderPlaceholder = () => <ImageSvg.Photo style={styles.uploadAvatar} height={72} width={72}/>;

  return (<TouchableOpacity onPress={handleCameraShot}>
    {uri ? renderAvatar() : renderPlaceholder()}
  </TouchableOpacity>)
}


const styles = StyleSheet.create({
  uploadAvatar: {
    alignContent: 'center',
    alignSelf: 'center',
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
    width: 54,
    height: 54
  },
  image: {
    height: '100%',
    width: '100%',
    borderRadius: 50, // <-- Outer Border Radius
  }
});
