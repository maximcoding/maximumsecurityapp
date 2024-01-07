import {requestAndroidCameraPermission} from "../utils/permissions";
import {isIOS} from "../utils";
import {launchCamera} from "react-native-image-picker";
import {useState} from "react";

export type FrontCameraProps = {
  cameraType: 'front' | 'back',
  mediaType: 'photo' | 'video' | 'mixed',
  saveToPhotos?: true,
  selectionLimit?: number;
};

const useCamera = (props: FrontCameraProps) => {

  let cameraType = props?.cameraType || 'back'
  let mediaType = props?.mediaType || 'photo';
  let saveToPhotos = props?.saveToPhotos || true;

  const [cameraShot, setCameraShot] = useState(null);
  const [shotUri, setShotUri] = useState(null);

  const openCamera = async () => {
    const hasPermissions = await requestAndroidCameraPermission();
    if (isIOS || hasPermissions) {
      const {assets} = await launchCamera({
        cameraType,
        mediaType,
        saveToPhotos,
      });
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

export default useCamera;
