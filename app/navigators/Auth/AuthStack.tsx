import React from "react";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {LoginScreen, NAVIGATIONS, SCREENS, SignupScreen} from "../../screens";
import {StackScreenOptions} from "../options/StackScreenOptions";
import {AppStackScreenProps} from "../AppStack";

export type AuthStackParamList = {
  [SCREENS.Login]: undefined,
  [SCREENS.Signup]: undefined
}

const Stack = createNativeStackNavigator<AuthStackParamList>();

export interface AuthStackScreenProps extends AppStackScreenProps<NAVIGATIONS.AuthStack> {
}

export const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={StackScreenOptions}
      initialRouteName={SCREENS.Login}>
      <Stack.Screen name={SCREENS.Login} component={LoginScreen}/>
      <Stack.Screen name={SCREENS.Signup} component={SignupScreen}/>
    </Stack.Navigator>
  );
};
