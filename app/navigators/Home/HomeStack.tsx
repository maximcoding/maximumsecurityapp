import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {NAVIGATIONS, SCREENS, USER_MENU_SCREENS} from "../../screens";
import React, {useEffect, useLayoutEffect} from "react";
import {HubsStack, SandwichButton} from "./HubsStack";
import {
    HalfStackModalScreenOptions,
    StackModalScreenOptions,
    StackScreenOptions,
    StackScreenWithBackButtonHeaderTitleOptions,
    StackScreenWithBackButtonOptions,
    StackScreenWithHeaderOptions,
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
import {SwitchAccountModal} from "../../screens/SwitchAccount/SwitchAccount.tsx";
import {navigate} from "../navigationUtilities.ts";
import {
    onFirebaseNotificationInit,
    setupFirebaseMessaging
} from "../../services/firebase.messaging.ts";
import {UserAccountScreen} from "../../screens/Account/UserAccountScreen.tsx";
import {UpdatePhoneNumber} from "../../screens/Account/UpdatePhoneNumber.tsx";
import {VerificationCode} from "../../screens/Auth/VerificationCode.tsx";
import {ChangePassword} from "../../screens/Account/ChangePassword.tsx";
import {UpdateEmailAddress} from "../../screens/Account/UpdateEmailAddress.tsx";
import {TitleScreenOptions} from "../options/TitleScreenOptions.tsx";
import {Languages} from "../../screens/Account/Languages.tsx";
import {ZoneTypeModal} from "../../screens/Hubs/ZoneFeatures/ZoneTypeModal.tsx";
import {BackButton} from "../../components/Buttons/BackButton.tsx";
import {useTranslation} from "react-i18next";
import {useHubName} from "../../hooks/useHubName.tsx";
import {HubSettingsScreen} from "../../screens/HubSettings/HubSettingsScreen.tsx";
import {HubsList} from "../../screens/Hubs/HubList.tsx";
import {accountsKey, cacheStorage} from "../../storage.ts";
import {SirenFeatures} from "../../screens/Hubs/SirenFeatures/SirenFeatures.tsx";
import {SignupSuccess} from "../../screens/Auth/SignupSuccess.tsx";
import {OnBoardingStack} from "../../screens/OnBoarding/OnBoarding.tsx";
import {useIsFirstTimeOpen} from "../../hooks/useIsFirstTimeOpen.tsx";

export type HomeTabsParamList = {
    [NAVIGATIONS.RoomsStack]: undefined
    [NAVIGATIONS.HubsStack]: undefined
    [NAVIGATIONS.AlertsStack]: undefined
    [NAVIGATIONS.YoutubeStack]: undefined
}
const Tab = createBottomTabNavigator<HomeTabsParamList>();

const HomeTabs = () => {

    const {
        setFcmTokens,
        fcmTokens,
        updateFcmTokens,
        loadHubs,
        uid,
        setError,
        email,
        password
    } = useStore();
    const {showToast} = useAndroidToast();

    useLayoutEffect(() => {
        if (uid) {
            loadHubs(uid);
        }
    }, [uid]);

    const saveLogins = async () => {
        try {
            const accounts = await cacheStorage.getString(accountsKey);
            const all = accounts ? accounts : {};
            const update = {...all, [email]: {password}};
            await cacheStorage.set(accountsKey, update);
        } catch (e) {
            console.log('could not save logins', e);
        }
    }
    const messagePermissions = async () => {
        getMessagingPermissionsToken().then((res) => {
            const {status, newToken} = res;
            setFcmTokens(newToken);
            if (__DEV__) {
                showToast('FCM is ' + status);
            }
            updateFcmTokens();
        }).catch(err => {
            console.log('getMessagingPermissionsToken', err);
            setError(err);
        });
    }

    const onNotificationOpen = (remoteMessage: any) => {
        if (remoteMessage) {
            console.log('getInitialNotification:', remoteMessage);
            navigate(NAVIGATIONS.AlertsStack, {message: remoteMessage})
        }
    }
    const onNotificationOpenError = (err: any) => console.log('getInitialNotification', err);


    useEffect(() => {
        if (email && password) {
            saveLogins();
        }
    }, [email, password]);

    useEffect(() => {
        messagePermissions();
    }, []);

    useEffect(() => {
        const hasTokens = Object.keys(fcmTokens)?.length;
        if (hasTokens) {
            onFirebaseNotificationInit(onNotificationOpen, onNotificationOpenError);
            setupFirebaseMessaging();
        }
    }, [fcmTokens]);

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
        headerStyle: {
            height: $headerHeight,
            backgroundColor: palette.transparent,
            borderBottomWidth: 0,
        },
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
    [SCREENS.ZoneTypeModal]: undefined;
    [SCREENS.SignupSuccess]: undefined;
    [USER_MENU_SCREENS.SwitchAccount]: undefined;
}
const Stack = createStackNavigator<HomeStackParamList>();


export const HomeStack = () => {

    const {isFirstTimeOpen} = useIsFirstTimeOpen();
    const {t} = useTranslation();

    const {hubName} = useHubName();

    return <Stack.Navigator initialRouteName={isFirstTimeOpen ? SCREENS.SignupSuccess : NAVIGATIONS.HomeTabs}
                            screenOptions={StackScreenOptions}>
        <Stack.Screen name={SCREENS.SignupSuccess} component={SignupSuccess}/>
        <Stack.Screen options={{headerShown: false}} name={NAVIGATIONS.OnBoarding} component={OnBoardingStack}/>
        <Stack.Screen name={NAVIGATIONS.HomeTabs} component={HomeTabs}/>
        <Stack.Screen name={NAVIGATIONS.AddHubStack} component={AddHubStack}/>
        <Stack.Screen name={NAVIGATIONS.AddDeviceStack} component={AddDeviceStack}
                      options={{headerShown: false}}/>
        <Stack.Screen name={NAVIGATIONS.UserMenuStack} component={UserMenuStack}/>
        <Stack.Screen name={SCREENS.ZoneFeatures} component={ZoneFeatures} options={DeviceFeatureOptions}/>
        <Stack.Screen name={SCREENS.SirenFeatures} component={SirenFeatures} options={DeviceFeatureOptions}/>

        <Stack.Group screenOptions={HalfStackModalScreenOptions}>
            <Stack.Screen name={SCREENS.ShabbatStatusModal} component={ShabbatStatusModal}/>
            <Stack.Screen name={SCREENS.ZoneTypeModal} component={ZoneTypeModal}/>
        </Stack.Group>
        <Stack.Group screenOptions={StackModalScreenOptions}>
            <Stack.Screen name={USER_MENU_SCREENS.SwitchAccount} component={SwitchAccountModal}/>
        </Stack.Group>
        <Stack.Screen name={SCREENS.QRCamera} component={QRCamera}/>
        <Stack.Group screenOptions={StackScreenWithBackButtonHeaderTitleOptions}>
            <Stack.Screen name={USER_MENU_SCREENS.AccountSettings as any}
                          component={UserAccountScreen}
                          options={props => TitleScreenOptions(props)}
            />
            <Stack.Screen name={USER_MENU_SCREENS.HubSettings} component={HubSettingsScreen}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={USER_MENU_SCREENS.HubList as any} component={HubsList}
                          options={props => TitleScreenOptions(props, '', t)}/>
            <Stack.Screen name={SCREENS.HomeLanguages as any}
                          component={Languages}
                          options={props => TitleScreenOptions(props)}/>

            <Stack.Screen name={SCREENS.UpdatePhoneNumber as any}
                          component={UpdatePhoneNumber}
                          options={props => TitleScreenOptions(props)}/>
            <Stack.Screen name={SCREENS.VerificationCode as any}
                          component={VerificationCode}/>

            <Stack.Screen name={SCREENS.UpdateEmailAddress as any}
                          component={UpdateEmailAddress}
                          options={props => TitleScreenOptions(props)}/>

            <Stack.Screen name={SCREENS.ChangePassword as any}
                          component={ChangePassword}
                          options={props => TitleScreenOptions(props)}/>
        </Stack.Group>
    </Stack.Navigator>
}
export const DeviceFeatureOptions = (props: any) => {

    const title = props?.route?.name;
    return {
        ...StackScreenWithBackButtonOptions(props),
        headerStyle: {
            height: $headerHeight,
            backgroundColor: palette.transparent,
            borderBottomWidth: 0,
        },
        headerBackImage: () => <BackButton style={{bottom: 0}} showTitle={false} {...props} />,
        headerTitle: (props) => <HeaderTitle {...props} title={title}/>
    }
}
