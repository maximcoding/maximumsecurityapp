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

  const openCamera = async () => {
    const hasPermissions = await requestAndroidCameraPermission();
    if (isIOS || hasPermissions) {
      const {assets} = await launchCamera(props);
      setCameraShot(assets[0]);
      return assets[0];
    }
  }

  return {
    cameraShot,
    openCamera
  }
}

export default useFrontCamera;
