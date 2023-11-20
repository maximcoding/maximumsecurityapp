import {requestAndroidCameraPermission} from "../utils/permissions";
import {isIOS} from "../utils";
import {launchCamera} from "react-native-image-picker";
import {useState} from "react";

export type FrontCameraProps = {
  mediaType: 'photo',
  cameraType: 'front', saveToPhotos: true
};

const useFrontCamera = (props: FrontCameraProps = {
  mediaType: 'photo',
  cameraType: 'front',
  saveToPhotos: true
}) => {

  const [cameraShot, setCameraShot] = useState(null);
  const [shotUri, setShotUri] = useState(null);

  const openCamera = async () => {
    const hasPermissions = await requestAndroidCameraPermission();
    if (isIOS || hasPermissions) {
      const {assets} = await launchCamera(props);
      setCameraShot(assets[0]);
      setShotUri(assets[0].uri);
      return assets[0];
    }
  }

  return {
    cameraShot,
    shotUri,
    openCamera
  }
}

export default useFrontCamera;
