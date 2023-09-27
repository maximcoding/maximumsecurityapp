import {NavigationContainer} from "@react-navigation/native";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import React from "react";
import {ActivityIndicator} from "react-native";
import Config from "../config";
import {navigationRef, useBackButtonHandler, useNavigationPersistence} from "./navigationUtilities";
import {AuthStack} from "./Auth/AuthStack";
import {NAVIGATIONS, SCREENS} from "../screens";
import {HomeStack} from "./Home/HomeStack";
import {useAppStore} from "../store";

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

  const {isAuthenticated, theme} = useAppStore(state => state);

  useBackButtonHandler((routeName) => exitRoutes.includes(routeName));

  const {
    initialState,
    onStateChange,
    isRestored
  } = useNavigationPersistence(PERSISTENCE_KEY);

  if (!isRestored) {
    return <ActivityIndicator/>;
  }
  return (
    <NavigationContainer
      initialState={initialState}
      onStateChange={onStateChange}
      ref={navigationRef}
      theme={theme}
      {...props}
    >
      {isAuthenticated ? <HomeStack/> : <AuthStack/>}
    </NavigationContainer>
  );
};
