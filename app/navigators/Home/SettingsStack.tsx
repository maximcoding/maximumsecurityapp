import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {SCREENS, SettingsScreen} from "../../screens"
import {createStackNavigator} from "@react-navigation/stack";
import {DevicesNavigatorParamList} from "./DevicesStack";
import {StackScreenOptions} from "../options/StackScreenOptions";
import {Languages} from "../../screens/Languages";

export type SettingsNavigatorParamList = {
  [SCREENS.Settings]: undefined
  [SCREENS.Languages]: undefined
}

const Stack = createNativeStackNavigator<SettingsNavigatorParamList>()
export const SettingsStack = () => {

  return (
    <Stack.Navigator screenOptions={StackScreenOptions}
                     initialRouteName={SCREENS.Settings}>
      <Stack.Screen name={SCREENS.Settings} component={SettingsScreen}/>
      <Stack.Screen name={SCREENS.Languages} component={Languages}/>

    </Stack.Navigator>
  )
}


const RootStack = createStackNavigator();

export type DevicesNavigatorProps<T extends keyof DevicesNavigatorParamList> = NativeStackScreenProps<DevicesNavigatorParamList, T>


