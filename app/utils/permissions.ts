import {PermissionsAndroid} from 'react-native';
import {isIOS} from "./index";
import {messaging} from "../../firebase.config";
import {getMessagingToken} from "../services/messaging";

export const requestIOSMessagingPermissions = async () => {
  const authStatus = await messaging().requestPermission();
  const enabled = authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  return enabled;
}

export const requestAndroidMessagingPermissions = async () => {
  return await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
}


export const getMessagingPermissionsToken = async () => {
  let status = null;
  if (isIOS) {
    status = await requestIOSMessagingPermissions();
  } else {
    status = await requestAndroidMessagingPermissions();
  }
  const newToken = await getMessagingToken();
  return {status, newToken};
}


export const requestAndroidCameraPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'MaximumSecurityApp Camera Permission',
        message:
          'MaximumSecurityApp needs access to your camera ' +
          'so you can take some awesome picture of yourself',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      console.log('You can use the camera');
      return true;
    } else {
      console.log('Camera permission denied');
      return false;
    }
  } catch (err) {
    console.warn(err);
  }
}
