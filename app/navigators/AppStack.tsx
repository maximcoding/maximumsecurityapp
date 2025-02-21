import {NavigationContainer} from "@react-navigation/native";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import React, {useEffect} from "react";
import Config from "../config";
import {navigationRef, useBackButtonHandler, useNavigationPersistence} from "./navigationUtilities";
import {NAVIGATIONS} from "../screens";
import {HomeStack} from "./Home/HomeStack";
import {useStore} from "../store/app.store";
import {AuthStack} from "./AuthStack";
// import BootSplash from 'react-native-bootsplash';
import {Loader} from "../components/Loader";
import {StatusBar, View, ViewStyle} from "react-native";
import {useTranslation} from "react-i18next";
import {palette} from "../theme";
import {enableScreens} from "react-native-screens";

enableScreens();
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

import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from "react-native-gesture-handler";

export const AppStack = (props: AppStackProps) => {

    const {t} = useTranslation();
    const {isAuthenticated, theme, error} = useStore();
    const {initialState, onStateChange, isRestored} = useNavigationPersistence(PERSISTENCE_KEY);
    useBackButtonHandler((routeName) => exitRoutes.includes(routeName));

    const onReady = () => {
        // BootSplash.hide({fade: true});
    }

    if (!isRestored) {
        return <Loader/>;
    }


    return (
        <GestureHandlerRootView style={{flex: 1}}>
            <SafeAreaProvider>
                <StatusBar barStyle="light-content" backgroundColor={palette.black}/>
                <NavigationContainer
                    ref={navigationRef}
                    initialState={initialState}
                    onStateChange={onStateChange}
                    onReady={onReady}
                    theme={theme}
                    {...props}
                >
                    {isAuthenticated ? <HomeStack/> : <AuthStack/>}
                </NavigationContainer>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
};

const root$: ViewStyle = {flex: 1}
