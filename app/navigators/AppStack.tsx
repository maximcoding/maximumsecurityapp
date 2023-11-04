import {NavigationContainer} from "@react-navigation/native";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import React, {useEffect, useState} from "react";
import {ActivityIndicator, DeviceEventEmitter} from "react-native";
import Config from "../config";
import {navigate, navigationRef, useBackButtonHandler, useNavigationPersistence} from "./navigationUtilities";
import {NAVIGATIONS, SCREENS} from "../screens";
import {HomeStack} from "./Home/HomeStack";
import {useAppStore} from "../store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {getMessagingPermissionsToken} from "../utils/permissions";
import {SafeAreaProvider} from "react-native-safe-area-context";
import {AuthStack} from "./Auth/AuthStack";
import {OnBoardingStack} from "../screens/OnBoarding/OnBoarding";
import BootSplash from "react-native-bootsplash";

/**
 * This type allows TypeScript to know what routes are defined in this navigator
 * as well as what properties (if any) they might take when navigating to them.
 *
 * If no params are allowed, pass through `undefined`.
 *
 * For more information, see this documentation:
 *   https://reactnavigation.org/docs/params/
 *   https://reactnavigation.org/docs/typescript#type-checking-the-navigator
 *   https://reactnavigation.org/docs/typescript/#organizing-types
 */
export type AppStackParamList = {
  [NAVIGATIONS.HomeTabs]: undefined,
  [NAVIGATIONS.ControlMenuTabs]: undefined,
  [NAVIGATIONS.AuthStack]: undefined;
}

/**
 * This is a list of all the route names that will exit the app if the back button
 * is pressed while in that screen. Only affects Android.
 */
const exitRoutes = Config.exitRoutes;

// Documentation: https://reactnavigation.org/docs/stack-navigator/
// const Stack = createNativeStackNavigator<AppStackParamList>();
export interface AppStackProps extends Partial<React.ComponentProps<typeof NavigationContainer>> {
}

export type AppStackScreenProps<T extends keyof AppStackParamList> = NativeStackScreenProps<AppStackParamList, T>

const PERSISTENCE_KEY = "NAVIGATION_STATE_V1";

export const AppStack = (props: AppStackProps) => {


  const [loading, setLoading] = useState(true);
  const [isFirstTimeLoad, setIsFirstTimeLoad] = useState(false);
  const {isAuthenticated, theme, fcmTokens, setFcmTokens} = useAppStore(state => state);
  const {initialState, onStateChange, isRestored} = useNavigationPersistence(PERSISTENCE_KEY);
  useBackButtonHandler((routeName) => exitRoutes.includes(routeName));


  const checkForFirstTimeLoaded = async () => {
    const result = await AsyncStorage.getItem('isFirstTimeOpen');
    if (result === null) {
      setIsFirstTimeLoad(true);
    }
    setLoading(false);
  };

  const handleOnBoardingDone = () => {
    setIsFirstTimeLoad(false);
    AsyncStorage.setItem('isFirstTimeOpen', 'no');
  };

  useEffect(() => {
    getMessagingPermissionsToken().then(token => {
      console.log('getMessagingPermissionsToken', token);
      setFcmTokens(token);
    });
  }, []);

  useEffect(() => {
    checkForFirstTimeLoaded();
  }, []);


  if (!isRestored || loading) {
    return <ActivityIndicator/>;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer
        onReady={() => {
          BootSplash.hide({fade: true});
        }}
        initialState={initialState}
        onStateChange={onStateChange}
        ref={navigationRef}
        theme={theme}
        {...props}
      >
        {isFirstTimeLoad ? <OnBoardingStack {...props} onDone={handleOnBoardingDone}/> :
          (isAuthenticated ? <HomeStack/> : <AuthStack/>)
        }
      </NavigationContainer>
    </SafeAreaProvider>
  );
};
