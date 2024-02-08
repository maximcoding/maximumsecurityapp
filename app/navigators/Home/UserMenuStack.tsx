import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {SCREENS, UserMenuScreen} from "../../screens"
import {
  StackModalScreenOptions, StackScreenOptions,
  StackScreenWithBackButtonHeaderTitleOptions,
  StackScreenWithBackButtonOptions, StackScreenWithHeaderOptions,
} from "../options/StackScreenOptions";
import {HubStackScreenList} from "./HubsStack";
import {$headerHeight, $headerTitle} from "../../shared/styles";
import {palette} from "../../theme";
import {useTranslation} from "react-i18next";
import {useHubName} from "../../hooks/useHubName";
import {HeaderTitle} from "../../components/Titles/HeaderTitle";
import {UserSettings} from "../../screens/Settings/UserSettings";
import {BackButton} from "../../components/Buttons/BackButton";
import {UsersScreen} from "../../screens/Settings/UsersScreen";
import {useRoute} from "@react-navigation/native";
import {UserDetailsScreen} from "../../screens/Settings/UserDetails";

export type MenuNavigatorParamList = {
  [SCREENS.UserMenu]: undefined
  [SCREENS.UserSettings]: undefined
  [SCREENS.Users]: undefined
  [SCREENS.UserDetails]: undefined
}

const Stack = createNativeStackNavigator<MenuNavigatorParamList>()

export type UserMenuNavigatorProps<T extends keyof HubStackScreenList> = NativeStackScreenProps<HubStackScreenList, T>

export const UserMenuStack = (props) => {
  const {t} = useTranslation();
  const hubName = useHubName();

  return (
    <Stack.Navigator initialRouteName={SCREENS.UserMenu} screenOptions={StackScreenWithBackButtonHeaderTitleOptions}>
      <Stack.Screen name={SCREENS.UserMenu} component={UserMenuScreen}
                    options={props => ScreenOptions(props, t(hubName), t)}/>
      <Stack.Screen name={SCREENS.UserSettings} component={UserSettings}
                    options={props => ScreenOptions(props, t(hubName), t)}/>
      <Stack.Screen name={SCREENS.Users} component={UsersScreen}
                    options={props => ScreenOptions(props, t(hubName), t)}/>
      <Stack.Screen name={SCREENS.UserDetails} component={UserDetailsScreen}
                    options={props => ScreenOptions(props, t(hubName), t)}/>
    </Stack.Navigator>
  )
}


const ScreenOptions = (props, hubName, t) => {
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
    headerTitle: (p) => <HeaderTitle title={hubName + ' | ' + t(props?.route?.name)}/>,
  }
}

