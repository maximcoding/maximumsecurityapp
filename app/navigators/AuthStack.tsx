import React from "react";
import {NAVIGATIONS, SCREENS} from "../screens";
import {palette} from "../theme";
import {
  $headerHeight,
  $headerTitle,
} from "../shared/styles";
import {BackButton} from "../components/Buttons/BackButton";
import {createStackNavigator} from "@react-navigation/stack";
import {AuthScreen} from "../screens/Auth/AuthScreen";

export type AuthTabsScreen = {
  [SCREENS.Login]: undefined,
  [SCREENS.Signup]: undefined
}

const Stack = createStackNavigator<any>();

export const AuthStack = () => {
  return <Stack.Navigator screenOptions={AuthOptions} initialRouteName={NAVIGATIONS.AuthStack}>
    <Stack.Screen name={NAVIGATIONS.AuthStack} component={AuthScreen}/>
  </Stack.Navigator>
}

export const AuthOptions = (props: any) => {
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
      borderBottomWidth: 0,
    },
    headerBackImage: () => (<BackButton showTitle={true} {...props}/>),
  }
}

