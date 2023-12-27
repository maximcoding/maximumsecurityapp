import React from "react"
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import {SCREENS} from "../../screens"
import {StackScreenOptions} from "../options/StackScreenOptions";
import {RoomsScreen} from "../../screens/Rooms/RoomsScreen";

export type RoomsNavigatorParamList = {
  [SCREENS.Rooms]: undefined
}

// TODO Animating elements between screens FOR PHOTOS !!
// https://reactnavigation.org/docs/shared-element-transitions/

const Stack = createNativeStackNavigator<RoomsNavigatorParamList>()

export const RoomsStack = () => {

  return (
    <Stack.Navigator screenOptions={StackScreenOptions} initialRouteName={SCREENS.Rooms}>
      <Stack.Screen name={SCREENS.Rooms} component={RoomsScreen}/>
    </Stack.Navigator>
  )
}




