import React, {useEffect, useState} from "react";
import {NAVIGATIONS, SCREENS} from "../screens";
import {palette} from "../theme";
import {
    $headerHeight,
    $headerTitle,
} from "../shared/styles";
import {BackButton} from "../components/Buttons/BackButton";
import {createStackNavigator} from "@react-navigation/stack";
import {AuthTabsView} from "../screens/Auth/AuthTabsView";
import {Languages} from "../screens/Preferences/Languages.tsx";
import {VerificationCode} from "../screens/Auth/VerificationCode";
import {SignupSuccess} from "../screens/Auth/SignupSuccess";
import {useTranslation} from "react-i18next";
import {HeaderTitle} from "../components/Titles/HeaderTitle";
import {PageTitle} from "../components/Titles/PageTitle";
import {useIsFirstTimeOpen} from "../hooks/useIsFirstTimeOpen";
import {OnBoardingStack} from "../screens/OnBoarding/OnBoarding";
import {useStore} from "../store/app.store";
import {Spinner} from "../components/Spinner";
import {StackScreenOptions} from "./options/StackScreenOptions";
import {VerificationEmail} from "../screens/Auth/VerificationEmail";
import ForgotPassword from "../screens/Auth/ForgotPassword";
import PhoneVerification from "../screens/Auth/PhoneVerification";

export type AuthTabsScreen = {
    [SCREENS.Languages]: undefined
    [SCREENS.Login]: undefined,
    [SCREENS.VerificationCode]: undefined,
    [SCREENS.Signup]: undefined
    [SCREENS.SignupSuccess]: undefined
}

const Stack = createStackNavigator<any>();

export const AuthStack = () => {

    const {userProfile} = useStore();
    const {t} = useTranslation();
    const {isFirstTimeOpen, isLoading} = useIsFirstTimeOpen();
    const [initialRoute, setInitialRoute] = useState<any>(null);

    useEffect(() => {
        setInitialRoute(isFirstTimeOpen ? SCREENS.Languages : NAVIGATIONS.AuthTabsView);
    }, [isFirstTimeOpen]);


    if (!userProfile || isLoading || !initialRoute) {
        return <Spinner/>
    }

    return (<Stack.Navigator screenOptions={props => AuthStackOptions(props, t, isFirstTimeOpen)}
                             initialRouteName={initialRoute}>
        <Stack.Screen name={NAVIGATIONS.AuthTabsView} component={AuthTabsView}/>
        <Stack.Screen options={{headerShown: false}} name={SCREENS.Languages} component={Languages}/>
        <Stack.Screen options={{headerShown: false}} name={NAVIGATIONS.OnBoarding} component={OnBoardingStack}/>
        <Stack.Group screenOptions={props => ModalAuthOptions(props)}>
            <Stack.Screen name={SCREENS.SignupSuccess} component={SignupSuccess}/>
            <Stack.Screen name={SCREENS.VerificationCode} component={VerificationCode}/>
            <Stack.Screen name={SCREENS.VerificationEmail} component={VerificationEmail}/>
            <Stack.Screen name={SCREENS.ForgotPassword} component={ForgotPassword}/>
        </Stack.Group>
    </Stack.Navigator>)
}

export const AuthStackOptions = (props: any, t, isFirstTimeOpen) => ({
    ...StackScreenOptions(props),
    ...props,
    headerShown: true, // mandatory
    headerShadowVisible: false, // removed bottom border
    headerBackTitleVisible: false,
    headerTitleAlign: 'center',
    headerTitleStyle: $headerTitle,
    headerTintColor: palette.white,
    headerStyle: {
        height: $headerHeight,
        backgroundColor: palette.transparent,
        borderBottomWidth: 0
    },
    headerTitle: (props) => <HeaderTitle title={t(isFirstTimeOpen ? 'registration' : 'welcomeBack')}/>,
});

export const ModalAuthOptions = (props: any) => {
    const route = props.route;
    return {
        ...props,
        headerShown: true, // mandatory
        headerShadowVisible: false, // removed bottom border
        headerBackTitleVisible: false,
        headerTitleAlign: 'center',
        headerTitleStyle: $headerTitle,
        headerTintColor: palette.white,
        headerStyle: {
            height: $headerHeight,
            backgroundColor: palette.black,
            borderBottomWidth: 0
        },
        headerTitle: (props) => <PageTitle title={route.name}/>,
        headerBackImage: () => (<BackButton showTitle={false} {...props}/>),
    }
}

