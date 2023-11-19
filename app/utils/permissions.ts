import messaging from '@react-native-firebase/messaging';
import {PermissionsAndroid} from 'react-native';
import {isIOS} from "./index";

export const requestIOSMessagingPermissions = async () => {
  const authStatus = await messaging().requestPermission();
  const enabled = authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;
}

export const requestAndroidMessagingPermissions = () => PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);


export const getMessagingPermissionsToken = async () => {
  if (isIOS) {
    await requestIOSMessagingPermissions();
  } else {
    await requestAndroidMessagingPermissions();
  }
  return await messaging().getToken();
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
