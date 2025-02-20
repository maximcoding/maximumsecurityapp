import {PermissionsAndroid, Platform} from 'react-native';
import {isIOS} from "./index";
import {messaging} from "../../firebase.config";

export const getMessagingToken = async () => {
  try {
    const res = await messaging().registerDeviceForRemoteMessages();
    return await messaging().getToken();
  } catch (e) {
    throw e
  }
}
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
  try {
    let status = null;
    if (isIOS) {
      status = await requestIOSMessagingPermissions();
    } 
    if(Platform.OS === 'android') {
      status = await requestAndroidMessagingPermissions();
    }
    if(Platform.OS === 'windows') {
      return {status: null, newToken:''}
    }
    const newToken = await getMessagingToken();
    return {status, newToken};
  } catch (e) {
    throw e
  }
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
      return true;
    } else {
      return false;
    }
  } catch (err) {
    console.warn(err);
  }
}
