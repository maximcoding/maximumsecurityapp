import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {SCREENS, SettingsScreen} from "../../screens"
import {StackScreenOptions} from "../options/StackScreenOptions";

export type RoomsNavigatorParamList = {
  [SCREENS.Rooms]: undefined
}

// TODO Animating elements between screens FOR PHOTOS !!
// https://reactnavigation.org/docs/shared-element-transitions/

const Stack = createNativeStackNavigator<RoomsNavigatorParamList>()
export const RoomsStack = () => {

  return (
    <Stack.Navigator screenOptions={StackScreenOptions} initialRouteName={SCREENS.Rooms}>
      <Stack.Screen name={SCREENS.Rooms} component={SettingsScreen}/>
    </Stack.Navigator>
  )
}




