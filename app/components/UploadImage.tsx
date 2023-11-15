import {StyleSheet, TouchableOpacity} from "react-native";
import {ImageSvg} from "../assets";
import LinearGradient from "react-native-linear-gradient";
import React from "react";

export const UploadImage = () => {

  const handlePhotoUpload = () => {
  }

  return (<LinearGradient start={{x: 0, y: 2}} end={{x: 0, y: 0}}
                          colors={['#a1a0a0', 'rgba(255, 255, 255, 0)']}
                          style={styles.gradient}>
    <TouchableOpacity style={styles.imageButton}
                      onPress={handlePhotoUpload}>
      <ImageSvg.Photo style={styles.image}/>
    </TouchableOpacity>
  </LinearGradient>)
}

const styles = StyleSheet.create({
  imageButton: {
    borderRadius: 50,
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
    shadowRadius: 1,
    elevation: 5,
  },
  image: {alignSelf: 'center', height: '100%'},
  gradient: {
    zIndex: 1,
    width: '100%',
    height: 142,
    alignContent: 'center',
    justifyContent: 'center'
  }
})
