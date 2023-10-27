import messaging from '@react-native-firebase/messaging';
import {PermissionsAndroid} from 'react-native';

export const requestIOSMessagingPermissions = async () => {
  const authStatus = await messaging().requestPermission();
  const enabled = authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;
}

export const requestAndroidMessagingPermissions = () => PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);



