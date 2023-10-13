import React, {useEffect, useState} from 'react';
import {AppStack} from './app/navigators';
import './app/i18n';
import {withTranslation} from 'react-i18next';
import {SafeAreaView, ViewStyle} from "react-native";
import "react-native-devsettings/withAsyncStorage";
import messaging from "@react-native-firebase/messaging";
import {
  requestIOSMessagingPermissions, requestAndroidMessagingPermissions
} from "./app/utils/permissions";
import {useAppStore} from "./app/store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {isIOS} from "./app/utils";
import {OnBoarding} from "./app/screens/OnBoarding/OnBoarding";

// AsyncStorage.clear();

function App() {
  const [loading, setLoading] = useState(true);
  const [isFirstTimeLoad, setIsFirstTimeLoad] = useState(false);
  const {fcmTokens, setFcmTokens, language, setLanguage} = useAppStore();

  const getMessagingPermissions = async () => {
    if (isIOS) {
      await requestIOSMessagingPermissions();
    } else {
      await requestAndroidMessagingPermissions();
    }
    const token = await messaging().getToken();
    setFcmTokens(token);
  }

  const checkForFirstTimeLoaded = async () => {
    const result = await AsyncStorage.getItem('isFirstTimeOpen');
    if (result === null) setIsFirstTimeLoad(true);
    setLoading(false);
  };

  const handleOnBoardingDone = () => {
    setIsFirstTimeLoad(false);
    AsyncStorage.setItem('isFirstTimeOpen', 'no');
  };

  useEffect(() => {
    if (!language) {
      // setLanguage();
    }
  }, []);

  useEffect(() => {
    if (!fcmTokens) {
      getMessagingPermissions();
    }
  }, []);

  useEffect(() => {
    checkForFirstTimeLoaded();
  }, []);

  if (loading) return null;


  if (isFirstTimeLoad) {
    return (<OnBoarding onDone={handleOnBoardingDone}/>);
  }

  if (!isFirstTimeLoad) {
    return (
      <SafeAreaView style={root$}>
        <AppStack/>
      </SafeAreaView>
    );
  }
}

export default withTranslation()(App);


const root$: ViewStyle = {flex: 1}
