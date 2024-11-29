import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {SCREENS, USER_MENU_SCREENS, UserMenuScreen} from "../../screens"
import {
    StackScreenWithBackButtonHeaderTitleOptions,
} from "../options/StackScreenOptions";
import {HubStackScreenList} from "./HubsStack";
import {useTranslation} from "react-i18next";
import {useHubName} from "../../hooks/useHubName";
import {UsersScreen} from "../../screens/UserMenu/UsersScreen";
import {HUB_SETTINGS_NAVIGATIONS, HubSettingsScreen} from "../../screens/HubSettings/HubSettingsScreen.tsx";
import {UserDetailsScreen} from "../../screens/UserDetails/UserDetails.tsx";
import {SelectRoleScreen} from "../../screens/UserDetails/AccessSettingsScreen/SelectRoleScreen.tsx";
import {PinCodeScreen} from "../../screens/UserDetails/AccessSettingsScreen/PinCodeScreen.tsx";
import {AdvancedSettings, HUB_ADVANCED_SETTINGS_NAVIGATIONS} from "../../screens/HubSettings/AdvancedSettings.tsx";
import {NetworkSettings} from "../../screens/HubSettings/NetworkSettings.tsx";
import {CentralStationsScreen} from "../../screens/HubSettings/CentralStationsScreen.tsx";
import {ContactsScreen} from "../../screens/HubSettings/ContactsScreen.tsx";
import AutoArmScreen from "../../screens/HubSettings/AutoArmScreen.tsx";
import {ShabbatModeScreen} from "../../screens/HubSettings/ShabbatMode.tsx";
import {ReportToCMSScreen} from "../../screens/HubSettings/ReportToCMSScreen.tsx";
import {SelectedCMSScreen} from "../../screens/HubSettings/SelectedCMSScreen.tsx";
import {TitleScreenOptions} from "../options/TitleScreenOptions.tsx";
import {HubsList} from "../../screens/Hubs/HubList.tsx";

export type MenuNavigatorParamList = {
    [USER_MENU_SCREENS.UserMenu]: undefined
    [USER_MENU_SCREENS.HubSettings]: undefined
    [USER_MENU_SCREENS.UserDetails]: undefined
    [USER_MENU_SCREENS.AddSystem]: undefined
    [USER_MENU_SCREENS.AccountSettings]: undefined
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

            <Stack.Screen name={USER_MENU_SCREENS.UserMenu} component={UserMenuScreen}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={USER_MENU_SCREENS.HubSettings} component={HubSettingsScreen}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={USER_MENU_SCREENS.HubList as any} component={HubsList}
                          options={props => TitleScreenOptions(props, '', t)}/>

            <Stack.Screen name={USER_MENU_SCREENS.UserDetails} component={UserDetailsScreen}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.SelectRole} component={SelectRoleScreen}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.PinCode} component={PinCodeScreen}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.Users} component={UsersScreen}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.AdvancedSettings} component={AdvancedSettings}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.NetworkSettings} component={NetworkSettings}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.CentralStations} component={CentralStationsScreen}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.Contacts} component={ContactsScreen}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.AutoArm} component={AutoArmScreen}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_SETTINGS_NAVIGATIONS.ShabbatMode} component={ShabbatModeScreen}
                          options={props => TitleScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={HUB_ADVANCED_SETTINGS_NAVIGATIONS.ReportToCMS as any} component={ReportToCMSScreen}
                          options={props => TitleScreenOptions(props, '', t)}/>

            <Stack.Screen name={HUB_ADVANCED_SETTINGS_NAVIGATIONS.SelectedCMS as any} component={SelectedCMSScreen}
                          options={props => TitleScreenOptions(props, '', t)}/>


        </Stack.Navigator>
    )
}



