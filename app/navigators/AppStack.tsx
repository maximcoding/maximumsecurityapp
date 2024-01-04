import {NavigationContainer, useFocusEffect} from "@react-navigation/native";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import React, {useCallback, useEffect} from "react";
import Config from "../config";
import {navigationRef, useBackButtonHandler, useNavigationPersistence} from "./navigationUtilities";
import {NAVIGATIONS} from "../screens";
import {HomeStack} from "./Home/HomeStack";
import {useStore} from "../store";
import {getMessagingPermissionsToken} from "../utils/permissions";
import {SafeAreaProvider} from "react-native-safe-area-context";
import {AuthStack} from "./AuthStack";
import BootSplash from 'react-native-bootsplash';
import {Loader} from "../components/Loader";
import {Alert, Modal} from "react-native";
import {useAndroidToast} from "../hooks/useAndroidToast";
import AsyncStorage from "@react-native-async-storage/async-storage";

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
  [NAVIGATIONS.AuthTabsView]: undefined;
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

  const {isAuthenticated, theme, setFcmTokens} = useStore(state => state);

  const {initialState, onStateChange, isRestored} = useNavigationPersistence(PERSISTENCE_KEY);
  useBackButtonHandler((routeName) => exitRoutes.includes(routeName));
  const handleNavigationOnReady = () => {
    BootSplash.hide({fade: true});
  }

  if (!isRestored) {
    return <Loader/>;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer
        ref={navigationRef}
        initialState={initialState}
        onStateChange={onStateChange}
        onReady={handleNavigationOnReady}
        theme={theme}
        {...props}
      >
        {isAuthenticated ? <HomeStack {...props}/> : <AuthStack/>}
      </NavigationContainer>
    </SafeAreaProvider>
  );
};
