import {ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import React, {useEffect, useState} from "react";
import {BorderGradient} from "./BorderGradient";
import {useApiService} from "../services/api.service";
import {useStore} from "../store";
import {ImageSvg} from "../assets";
import useFrontCamera from "../hooks/useFrontCamera";

export const Avatar = () => {

  const {downloadUserImage} = useApiService();
  const [isLoading, setIsLoading] = useState(true);
  const [uri, setUri] = useState('');
  const {userProfile, uid, uploadUserImage} = useStore.getState();
  const {openCamera} = useFrontCamera();

  const loadUserImage = async () => {
    const {image} = userProfile;
    if (image) {
      const uri = await downloadUserImage(uid, image);
      setUri(uri);
    }
    setIsLoading(false);
  }

  const handleCameraShot = async () => {
    const cameraShot = await openCamera();
    const {fileName, uri} = cameraShot;
    try {
      setIsLoading(true);
      const res = uploadUserImage(uid, {fileName, uri});
      await loadUserImage();
    } catch (e) {
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadUserImage();
  }, [userProfile]);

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
