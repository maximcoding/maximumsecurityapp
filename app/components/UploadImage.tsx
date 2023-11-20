import {Image, StyleSheet, TouchableOpacity} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import React from "react";
import {ImageSvg} from "../assets";


export type UploadImageProps = {
  uri: string;
  onPress: any;
  width: any;
  height: any;
}

export const UploadImage = ({uri, onPress}) => {

  return (
    <TouchableOpacity style={styles.imageButton} onPress={onPress}>
      {uri && <Image style={styles.image} source={{uri}}/>}
      {!uri && <ImageSvg.Photo style={styles.imagePlaceholder}/>}
    </TouchableOpacity>)
}

const styles = StyleSheet.create({
  imageButton: {
    borderRadius: 100,
    height: 88,
    width: 88,
    alignSelf: 'center',
    alignContent: "center",
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  image: {
    alignSelf: 'center',
    height: 75,
    width: 75,
    borderRadius: 100,
  },
  imagePlaceholder: {
    alignSelf: 'center', height: '100%'
  },
})
