import React, {useEffect} from 'react';
import {AppStack} from './app/navigators';
import './app/i18n';
import {withTranslation} from 'react-i18next';
import {Platform, SafeAreaView, ViewStyle} from "react-native";
import "react-native-devsettings/withAsyncStorage";
import messaging from "@react-native-firebase/messaging";
import {
  requestIOSMessagingPermissions, requestAndroidMessagingPermissions
} from "./app/utils/permissions";
import {useAppStore} from "./app/store";


function App() {
  const {fcmTokens, setFcmTokens} = useAppStore();
  const getMessagingPermissions = async () => {
    const isIOS = Platform.OS === "ios";
    if (isIOS) {
      await requestIOSMessagingPermissions();
    } else {
      await requestAndroidMessagingPermissions();
    }
    const token = await messaging().getToken();
    setFcmTokens(token);
  }
  useEffect(() => {
    if (!fcmTokens) {
      getMessagingPermissions();
    }
  }, [])

  return (
    <SafeAreaView style={root$}>
      <AppStack/>
    </SafeAreaView>
  );
}

export default withTranslation()(App);


const root$: ViewStyle = {flex: 1}
