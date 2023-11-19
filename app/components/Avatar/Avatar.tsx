import {ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import React from "react";
import {BorderGradient} from "../BorderGradient";
import {ImageSvg} from "../../assets";
import userUserImage from "../../hooks/userUserImage";

export const Avatar = () => {

  const {isLoading, handleCameraShot, uri} = userUserImage();

  if (isLoading) {
    return <ActivityIndicator size={35} style={[styles.loader]}/>
  }

  const renderAvatar = () => <BorderGradient styles={styles.gradientBorder}>
    <Image style={styles.image} source={{uri}}/>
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
