import React, {useState, useEffect, useRef} from "react";
import {BackHandler, Linking, Platform} from "react-native";
import {NavigationState, createNavigationContainerRef} from "@react-navigation/native";
import Config from "../config";
import type {PersistNavigationConfig} from "../config/config.base";
import {useIsMounted} from "../hooks/useIsMounted";
import type {AppStackParamList} from "./AppStack";
import {mmkvStorage, navigationStorage} from "../mmkv.storage.ts";


/**
 * Reference to the root App Navigator.
 *
 * If needed, you can use this to access the navigation object outside of a
 * `NavigationContainer` context. However, it's recommended to use the `useNavigation` hook whenever possible.
 * @see https://reactnavigation.org/docs/navigating-without-navigation-prop/
 *
 * The interfaces on this reference will only let you reference top level navigators. If you have
 * nested navigators, you'll need to use the `useNavigation` with the stack navigator's ParamList type.
 */
export const navigationRef = createNavigationContainerRef<AppStackParamList>();

/**
 * Gets the current screen from any navigation state.
 */
export function getActiveRouteName(
    state: ReturnType<typeof navigationRef.getRootState>
): keyof AppStackParamList {
    const route = state?.routes[state?.index];

    // Found the active route -- return the name
    if (!route?.state) return route?.name as keyof AppStackParamList;

    // Recursive call to deal with nested routers
    return getActiveRouteName(route?.state as NavigationState<AppStackParamList>);
}

/**
 * Hook that handles Android back button presses and forwards those on to
 * the navigation or allows exiting the app.
 */
export function useBackButtonHandler(canExit: (routeName: string) => boolean) {
    // ignore if iOS ... no back button!
    if (Platform.OS === "ios") return;

    // The reason we're using a ref here is because we need to be able
    // to update the canExit function without re-setting up all the listeners
    const canExitRef = useRef(canExit);

    useEffect(() => {
        canExitRef.current = canExit;
    }, [canExit]);

    useEffect(() => {
        // We'll fire this when the back button is pressed on Android.
        const onBackPress = () => {
            if (!navigationRef.isReady()) {
                return false;
            }

            // grab the current route
            const routeName = getActiveRouteName(navigationRef.getRootState());

            // are we allowed to exit?
            if (canExitRef.current(routeName)) {
                // exit and let the system know we've handled the event
                BackHandler.exitApp();
                return true;
            }

            // we can't exit, so let's turn this into a back action
            if (navigationRef.canGoBack()) {
                navigationRef.goBack();
                return true;
            }

            return false;
        };

        // Subscribe when we come to life
        BackHandler.addEventListener("hardwareBackPress", onBackPress);

        // Unsubscribe when we're done
        return () => BackHandler.removeEventListener("hardwareBackPress", onBackPress);
    }, []);
}

/**
 * This helper function will determine whether we should enable navigation persistence
 * based on a config setting and the __DEV__ environment (dev or prod).
 */
function navigationRestoredDefaultState(persistNavigation: PersistNavigationConfig) {
    if (persistNavigation === "always") return false;
    if (persistNavigation === "dev" && __DEV__) return false;
    if (persistNavigation === "prod" && !__DEV__) return false;

    // all other cases, disable restoration by returning true
    return true;
}

/**
 * Custom hook for persisting navigation state.
 */
export function useNavigationPersistence(persistenceKey: string) {
    const [initialState, setInitialState] = useState<any["initialState"]>();
    const isMounted = useIsMounted();
    const initNavState = navigationRestoredDefaultState(Config.persistNavigation);
    const [isRestored, setIsRestored] = useState(initNavState);
    const routeNameRef = useRef<keyof AppStackParamList | undefined>();

    const onStateChange: any["onStateChange"] = (state: any) => {
        const previousRouteName = routeNameRef.current;
        // @ts-ignore
        const currentRouteName = getActiveRouteName(state);
        if (previousRouteName !== currentRouteName) {
            // track screens.
            if (__DEV__) {
                // @ts-ignore
                // console.tron.log(currentRouteName);
            }
        }
        // Save the current route name for later comparison
        routeNameRef.current = currentRouteName;
        if (persistenceKey && state) {
            navigationStorage.set(persistenceKey, JSON.stringify(state));
        } else {
            navigationStorage.delete(persistenceKey);
        }
    };


    const restoreState = async () => {
        try {
            // Only restore state if there's no deep link and we're not on web
            const savedStateString = navigationStorage.getString(persistenceKey);
            const state = savedStateString ? JSON.parse(savedStateString) as any["initialState"] : null;
            if (state) setInitialState(state);
        } finally {
            if (isMounted()) setIsRestored(true);
        }
    };

    useEffect(() => {
        if (!isRestored) restoreState();
    }, [isRestored]);

    return {onStateChange, restoreState, isRestored, initialState};
}

/**
 * use this to navigate without the navigation
 * prop. If you have access to the navigation prop, do not use this.
 * @see https://reactnavigation.org/docs/navigating-without-navigation-prop/
 */
export function navigate(name: any, params?: any) {
    if (navigationRef.isReady()) {
        navigationRef.navigate(name, params);
    }
}

/**
 * This function is used to go back in a navigation stack, if it's possible to go back.
 * If the navigation stack can't go back, nothing happens.
 * The navigationRef variable is a React ref that references a navigation object.
 * The navigationRef variable is set in the App component.
 */
export function goBack() {
    if (navigationRef.isReady() && navigationRef.canGoBack()) {
        navigationRef.goBack();
    }
}

/**
 * resetRoot will reset the root navigation state to the given params.
 */
export function resetRoot(
    state: Parameters<typeof navigationRef.resetRoot>[0] = {index: 0, routes: []}
) {
    if (navigationRef.isReady()) {
        navigationRef.resetRoot(state);
    }
}
