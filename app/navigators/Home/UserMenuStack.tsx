import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {NAVIGATIONS, USER_MENU_SCREENS, UserMenuScreen} from "../../screens"
import {StackScreenWithBackButtonHeaderTitleOptions, StackScreenWithHeaderOptions} from "../options/StackScreenOptions";
import {HubStackScreenList} from "./HubsStack";
import {$headerTitle} from "../../shared/styles";
import {palette} from "../../theme";
import {useTranslation} from "react-i18next";
import {useHubName} from "../../hooks/useHubName";
import {HeaderTitle} from "../../components/Titles/HeaderTitle";
import {HUB_SETTINGS_NAVIGATIONS, Settings} from "../../screens/Settings/Hub/Settings";
import {BackButton} from "../../components/Buttons/BackButton";
import {UsersScreen} from "../../screens/Settings/UsersScreen";
import {UserDetailsScreen} from "../../screens/Settings/UserDetails/UserDetails";
import {AdvancedSettings} from "../../screens/Settings/Hub/AdvancedSettings";
import {NetworkSettings} from "../../screens/Settings/Hub/NetworkSettings";
import {CentralStationsScreen} from "../../screens/Settings/Hub/CentralStationsScreen";
import {ContactsScreen} from "../../screens/Settings/Hub/ContactsScreen";
import {AutoArmScreen} from "../../screens/Settings/Hub/AutoArmScreen";
import {ShabbatModeScreen} from "../../screens/Settings/Hub/ShabbatMode.tsx";

export type MenuNavigatorParamList = {
    [USER_MENU_SCREENS.UserMenu]: undefined
    [USER_MENU_SCREENS.Settings]: undefined
    [USER_MENU_SCREENS.UserDetails]: undefined
    [USER_MENU_SCREENS.AddNewHub]: undefined
    [HUB_SETTINGS_NAVIGATIONS.Users]: undefined
    [HUB_SETTINGS_NAVIGATIONS.AdvancedSettings]: undefined
    [HUB_SETTINGS_NAVIGATIONS.NetworkSettings]: undefined
    [HUB_SETTINGS_NAVIGATIONS.CentralStations]: undefined
    [HUB_SETTINGS_NAVIGATIONS.Contacts]: undefined
    [HUB_SETTINGS_NAVIGATIONS.AutoArm]: undefined
}

const Stack = createNativeStackNavigator<MenuNavigatorParamList>()

export type UserMenuNavigatorProps<T extends keyof HubStackScreenList> = NativeStackScreenProps<HubStackScreenList, T>

export const UserMenuStack = (props) => {

    const {t} = useTranslation();

    const hubName = useHubName();

    return (
        <Stack.Navigator initialRouteName={USER_MENU_SCREENS.UserMenu}
                         screenOptions={StackScreenWithBackButtonHeaderTitleOptions}>

            <Stack.Screen name={USER_MENU_SCREENS.UserMenu} component={UserMenuScreen}
                          options={props => ScreenOptions(props, hubName, t)}/>

            <Stack.Screen name={USER_MENU_SCREENS.Settings} component={Settings}
                          options={props => ScreenOptions(props, hubName, t)}/>
            <Stack.Screen name={USER_MENU_SCREENS.UserDetails} component={UserDetailsScreen}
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
    const title = hubName ? (hubName + ' | ') + routeName : routeName;
    return {
        ...props,
        headerShown: true, // mandatory
        headerShadowVisible: false, // removed bottom border
        headerBackTitleVisible: false,
        headerBackVisible: false,
        headerTitleAlign: 'center',
        headerTitleStyle: $headerTitle,
        headerTintColor: palette.white,
        headerLeft: () => <BackButton onPress={() => props.navigation.goBack()}/>,
        headerTitle: (p) => <HeaderTitle title={title}/>,
    }
}

