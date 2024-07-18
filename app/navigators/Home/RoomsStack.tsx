import React from "react"
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import {SCREENS} from "../../screens"
import {StackScreenOptions} from "../options/StackScreenOptions";
import RoomsScreen from "../../screens/Rooms/RoomsScreen.tsx";

export type RoomsNavigatorParamList = {
  [SCREENS.Rooms]: undefined
}

// TODO Animating elements between screens FOR PHOTOS !!
// https://reactnavigation.org/docs/shared-element-transitions/

const Stack = createNativeStackNavigator<RoomsNavigatorParamList>()

export const RoomsStack = () => {

  return (
    <Stack.Navigator initialRouteName={SCREENS.Rooms} screenOptions={StackScreenOptions} >
      <Stack.Screen name={SCREENS.Rooms} component={RoomsScreen}/>
    </Stack.Navigator>
  )
}




