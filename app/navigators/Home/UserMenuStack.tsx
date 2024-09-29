import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {SCREENS, USER_MENU_SCREENS, UserMenuScreen} from "../../screens"
import {
    HalfStackModalScreenOptions,
    StackModalScreenOptions,
    StackScreenWithBackButtonHeaderTitleOptions, StackTransparentScreenWithHeaderOptions
} from "../options/StackScreenOptions";
import {HubStackScreenList} from "./HubsStack";
import {$headerTitle} from "../../shared/styles";
import {palette, spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {useHubName} from "../../hooks/useHubName";
import {HeaderTitle} from "../../components/Titles/HeaderTitle";
import {BackButton} from "../../components/Buttons/BackButton";
import {UsersScreen} from "../../screens/UserMenu/UsersScreen";
import {HUB_SETTINGS_NAVIGATIONS, HubSettingsScreen} from "../../screens/HubSettings/HubSettingsScreen.tsx";
import {PreferencesScreen} from "../../screens/Preferences/PreferencesScreen.tsx";
import {UserDetailsScreen} from "../../screens/UserDetails/UserDetails.tsx";
import {SelectRoleScreen} from "../../screens/UserDetails/AccessSettingsScreen/SelectRoleScreen.tsx";
import {PinCodeScreen} from "../../screens/UserDetails/AccessSettingsScreen/PinCodeScreen.tsx";
import {AdvancedSettings} from "../../screens/HubSettings/AdvancedSettings.tsx";
import {NetworkSettings} from "../../screens/HubSettings/NetworkSettings.tsx";
import {CentralStationsScreen} from "../../screens/HubSettings/CentralStationsScreen.tsx";
import {ContactsScreen} from "../../screens/HubSettings/ContactsScreen.tsx";
import AutoArmScreen from "../../screens/HubSettings/AutoArmScreen.tsx";
import {ShabbatModeScreen} from "../../screens/HubSettings/ShabbatMode.tsx";
import {UseCameraScreen} from "../../screens/Hubs/AddHub/UseCameraScreen.tsx";
import {Languages} from "../../screens/Preferences/Languages.tsx";
import ForgotPassword from "../../screens/Auth/ForgotPassword.tsx";

export type MenuNavigatorParamList = {
    [USER_MENU_SCREENS.UserMenu]: undefined
    [USER_MENU_SCREENS.HubSettings]: undefined
    [USER_MENU_SCREENS.UserDetails]: undefined
    [USER_MENU_SCREENS.AddNewHub]: undefined
    [USER_MENU_SCREENS.Preferences]: undefined
    [HUB_SETTINGS_NAVIGATIONS.Users]: undefined
    [HUB_SETTINGS_NAVIGATIONS.PinCode]: undefined
    [HUB_SETTINGS_NAVIGATIONS.AdvancedSettings]: undefined
    [HUB_SETTINGS_NAVIGATIONS.NetworkSettings]: undefined
    [HUB_SETTINGS_NAVIGATIONS.CentralStations]: undefined
    [HUB_SETTINGS_NAVIGATIONS.Contacts]: undefined
    [HUB_SETTINGS_NAVIGATIONS.AutoArm]: undefined
    [HUB_SETTINGS_NAVIGATIONS.ShabbatMode]: undefined
}

const Stack = createNativeStackNavigator<MenuNavigatorParamList>()

export type UserMenuNavigatorProps<T extends keyof HubStackScreenList> = NativeStackScreenProps<HubStackScreenList, T>

export const UserMenuStack = (props) => {

    const {t} = useTranslation();

    const {hubName} = useHubName();

    return (
        <Stack.Navigator initialRouteName={USER_MENU_SCREENS.UserMenu}
                         screenOptions={StackScreenWithBackButtonHeaderTitleOptions}>

            <Stack.Group screenOptions={StackModalScreenOptions}>
                <Stack.Screen options={StackTransparentScreenWithHeaderOptions}
                              name={SCREENS.Languages as any}
                              component={Languages}/>
                <Stack.Screen
                    options={StackTransparentScreenWithHeaderOptions}
                    name={SCREENS.ForgotPassword as any} component={ForgotPassword}/>
            </Stack.Group>
            <Stack.Screen name={USER_MENU_SCREENS.UserMenu} component={UserMenuScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={USER_MENU_SCREENS.Preferences} component={PreferencesScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={USER_MENU_SCREENS.HubSettings} component={HubSettingsScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>


            <Stack.Screen name={USER_MENU_SCREENS.UserDetails} component={UserDetailsScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.SelectRole} component={SelectRoleScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.PinCode} component={PinCodeScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.Users} component={UsersScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.AdvancedSettings} component={AdvancedSettings}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.NetworkSettings} component={NetworkSettings}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.CentralStations} component={CentralStationsScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.Contacts} component={ContactsScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.AutoArm} component={AutoArmScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.ShabbatMode} component={ShabbatModeScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>


        </Stack.Navigator>
    )
}


const ScreenOptions = (props, hubName, t) => {
    const routeName = t(props?.route?.name);
    const title = hubName ? (hubName?.length > 10 ? hubName?.slice(0, 9) + '...' : hubName) + ' | ' + routeName : routeName;
    return {
        ...props,
        headerShown: true, // mandatory
        headerShadowVisible: false, // removed bottom border
        headerBackTitleVisible: false,
        headerBackVisible: false,
        headerTitleAlign: 'center',
        headerTitleStyle: $headerTitle,
        headerTintColor: palette.white,
        headerLeft: () => <BackButton onPress={() => props.navigation.goBack()}
                                      style={{paddingLeft: 0, padding: spacing.sm}}/>,
        headerTitle: (p) => <HeaderTitle title={title}/>,
    }
}

