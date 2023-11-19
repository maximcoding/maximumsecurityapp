import {ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import React, {useEffect, useState} from "react";
import {BorderGradient} from "./BorderGradient";
import {useApiService} from "../services/api.service";
import {useStore} from "../store";
import {UploadImage} from "./UploadImage";
import {ImageSvg} from "../assets";
import useFrontCamera from "../hooks/useFrontCamera";

export const Avatar = () => {

  const {downloadUserImage} = useApiService();
  const [uri, setUri] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const {userProfile, uid} = useStore.getState();
  const {cameraShot, openCamera} = useFrontCamera();
  const loadUserImage = async () => {
    const {image} = userProfile;
    if (image) {
      const uri = await downloadUserImage(uid, image);
      setUri(uri);
    }
    setIsLoading(false);
  }


  useEffect(() => {
    loadUserImage();
  }, [userProfile]);

  useEffect(() => {
    console.log('cameraShot', cameraShot);
  }, [cameraShot])

  if (isLoading) {
    return <ActivityIndicator size={35} style={[styles.loader]}/>
  }
  return (
    <BorderGradient styles={styles.gradientBorder}>
      {!uri && <TouchableOpacity onPress={openCamera}>
        <ImageSvg.Photo style={styles.uploadAvatar} height={72} width={72}/>
      </TouchableOpacity>}
      {uri && <Image style={styles.image} source={{uri}}/>}
    </BorderGradient>
  )
}


const styles = StyleSheet.create({
  uploadAvatar: {
    alignSelf: 'center',
    position: 'absolute',
    top: -12,
  },
  imagePlaceholder: {alignSelf: 'center', height: '100%'},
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
