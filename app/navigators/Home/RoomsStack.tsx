import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {SCREENS, SettingsScreen} from "../../screens"
import {createStackNavigator} from "@react-navigation/stack";
import {DevicesNavigatorParamList} from "./DevicesStack";
import {StackScreenOptions} from "../options/StackScreenOptions";
import {Languages} from "../../screens/Languages";

export type RoomsNavigatorParamList = {
  [SCREENS.Rooms]: undefined
}

const Stack = createNativeStackNavigator<RoomsNavigatorParamList>()
export const RoomsStack = () => {

  return (
    <Stack.Navigator screenOptions={StackScreenOptions} initialRouteName={SCREENS.Rooms}>
      <Stack.Screen name={SCREENS.Rooms} component={SettingsScreen}/>
    </Stack.Navigator>
  )
}




