import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {SCREENS, UserMenuScreen} from "../../screens"
import {
  StackModalScreenOptions, StackScreenOptions,
  StackScreenWithBackButtonHeaderTitleOptions,
  StackScreenWithBackButtonOptions,
} from "../options/StackScreenOptions";
import {HubStackScreenList} from "./HubsStack";
import {$headerHeight, $headerTitle} from "../../shared/styles";
import {palette} from "../../theme";
import {useTranslation} from "react-i18next";
import {useHubName} from "../../hooks/useHubName";
import {HeaderTitle} from "../../components/Titles/HeaderTitle";
import {UserSettings} from "../../screens/Settings/UserSettings";
import {BackButton} from "../../components/Buttons/BackButton";

export type MenuNavigatorParamList = {
  [SCREENS.UserMenu]: undefined
  [SCREENS.UserSettings]: undefined
}

const Stack = createNativeStackNavigator<MenuNavigatorParamList>()

export type UserMenuNavigatorProps<T extends keyof HubStackScreenList> = NativeStackScreenProps<HubStackScreenList, T>

export const UserMenuStack = (props) => {

  return (
    <Stack.Navigator initialRouteName={SCREENS.UserMenu} screenOptions={StackScreenWithBackButtonOptions}>
      <Stack.Screen name={SCREENS.UserMenu} component={UserMenuScreen}
                    options={ScreenOptions}/>
      <Stack.Screen name={SCREENS.UserSettings} component={UserSettings}
                    options={props => StackScreenWithBackButtonOptions(props)}/>
    </Stack.Navigator>
  )
}


const ScreenOptions = (props: any) => {
  const hubName = useHubName();
  const {t} = useTranslation();

  return {
    ...StackScreenWithBackButtonOptions(props),
    headerShown: true, // mandatory
    headerShadowVisible: false, // removed bottom border
    headerBackTitleVisible: false,
    headerTitleAlign: 'center',
    headerTitleStyle: $headerTitle,
    headerTintColor: palette.white,
    headerStyle: {
      borderBottomWidth: 0,
      backgroundColor: palette.transparent
    },
    headerTitle: (p) => <HeaderTitle title={t(hubName) + ' | ' + t('menu')}/>,
    headerLeft: () => <BackButton onPress={() => props.navigation.goBack()}/>,
    headerBackImage: () => null,
  }
}

