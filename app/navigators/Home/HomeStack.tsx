import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {NAVIGATIONS, SCREENS} from "../../screens";
import React, {useEffect, useLayoutEffect} from "react";
import {HubsStack, SandwichButton} from "./HubsStack";
import {
    HalfStackModalScreenOptions,
    StackScreenOptions, StackScreenWithBackButtonOptions, StackScreenWithHeaderOptions,
} from "../options/StackScreenOptions";
import {createStackNavigator} from "@react-navigation/stack";
import {TabScreenOptions} from "../options/TabScreenOptions";
import {RoomsStack} from "./RoomsStack";
import {AlertsStack} from "./AlertsStack.tsx";
import {AddHubStack} from "./AddHubStack";
import {AddDeviceStack} from "./AddDeviceStack";
import {YoutubeStack} from "./YoutubeStack";
import {getMessagingPermissionsToken} from "../../utils/permissions";
import {useStore} from "../../store/app.store";
import {useAndroidToast} from "../../hooks/useAndroidToast";
import {ZoneFeatures} from "../../screens/Hubs/ZoneFeatures/ZoneFeatures";
import {QRCamera} from "../../components/Screen/QRCamera";
import {UserMenuStack} from "./UserMenuStack";
import {palette} from "../../theme";
import {$headerHeight} from "../../shared/styles";
import {HeaderTitle} from "../../components/Titles/HeaderTitle";
import {AvatarUserName} from "../../components/Avatar/AvatarUserName";
import {ShabbatStatusModal} from "../../screens/Hubs/ZoneFeatures/ShabbatStatusModal";
import {StyleSheet} from "react-native";

export type HomeTabsParamList = {
    [NAVIGATIONS.RoomsStack]: undefined
    [NAVIGATIONS.HubsStack]: undefined
    [NAVIGATIONS.AlertsStack]: undefined
    [NAVIGATIONS.YoutubeStack]: undefined
}
const Tab = createBottomTabNavigator<HomeTabsParamList>();

const HomeTabs = () => {

    const {setFcmTokens, updateFcmTokens, loadHubs, hubs, uid, error, setError} = useStore();
    const {showToast} = useAndroidToast();

    useLayoutEffect(() => {
        if (uid) {
            loadHubs(uid);
        }
    }, [uid]);

    useEffect(() => {
        if (uid) {
            getMessagingPermissionsToken()
                .then(res => {
                    const {status, newToken} = res;
                    setFcmTokens(newToken);
                    showToast('FCM is ' + status)
                    updateFcmTokens();
                }).catch(e => {
                console.log('getMessagingPermissionsToken', e);
                setError(e);
            });
        }
    }, [uid]);


    return (
        <Tab.Navigator
            screenOptions={HomeScreenOptions}
            initialRouteName={NAVIGATIONS.HubsStack}>
            <Tab.Screen
                name={NAVIGATIONS.RoomsStack} component={RoomsStack}/>
            <Tab.Screen name={NAVIGATIONS.HubsStack} component={HubsStack}/>
            <Tab.Screen name={NAVIGATIONS.AlertsStack} component={AlertsStack}/>
            <Tab.Screen name={NAVIGATIONS.YoutubeStack} component={YoutubeStack}/>
        </Tab.Navigator>
    );
};

const HomeScreenOptions = (props) => {

    return {
        ...TabScreenOptions(props),
        ...StackScreenWithHeaderOptions(props),
        headerShow: false,
        headerLeft: () => <AvatarUserName/>,
        headerRight: () => <SandwichButton/>,
    }
}


export type HomeStackParamList = {
    [SCREENS.Languages]: undefined,
    [NAVIGATIONS.OnBoarding]: undefined,
    [NAVIGATIONS.HomeTabs]: undefined,
    [NAVIGATIONS.AddHubStack]: undefined,
    [NAVIGATIONS.AddDeviceStack]: undefined
    [NAVIGATIONS.UserMenuStack]: undefined
    [SCREENS.ZoneFeatures]: undefined
    [SCREENS.QRCamera]: undefined
    [SCREENS.ShabbatStatusModal]: undefined;
}
const Stack = createStackNavigator<HomeStackParamList>();


export const HomeStack = () => {

    return <Stack.Navigator initialRouteName={NAVIGATIONS.HomeTabs} screenOptions={StackScreenOptions}>
        <Stack.Screen name={NAVIGATIONS.HomeTabs} component={HomeTabs}/>
        <Stack.Screen name={NAVIGATIONS.AddHubStack} component={AddHubStack}/>
        <Stack.Screen name={NAVIGATIONS.AddDeviceStack} component={AddDeviceStack}/>
        <Stack.Screen name={NAVIGATIONS.UserMenuStack} component={UserMenuStack}/>
        <Stack.Screen name={SCREENS.ZoneFeatures} component={ZoneFeatures} options={ZoneFeatureOptions}/>
        <Stack.Group screenOptions={HalfStackModalScreenOptions}>
            <Stack.Screen name={SCREENS.ShabbatStatusModal} component={ShabbatStatusModal}/>
        </Stack.Group>
        <Stack.Screen name={SCREENS.QRCamera} component={QRCamera}/>
    </Stack.Navigator>
}

export const ZoneFeatureOptions = (props: any) => {
    return {
        ...StackScreenWithBackButtonOptions(props),
        headerTitleContainerStyle: {
            paddingVertical: 10,
        },
        headerStyle: {
            height: $headerHeight,
            backgroundColor: palette.transparent,
            borderBottomWidth: 0
        },
        headerTitle: (props) => {
            return <HeaderTitle {...props} title={SCREENS.ZoneFeatures}/>
        },
        headerRight: () => <SandwichButton/>,
    }
}
