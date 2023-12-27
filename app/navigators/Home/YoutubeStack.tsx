import React from "react"
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import {SCREENS} from "../../screens"
import {StackScreenOptions} from "../options/StackScreenOptions";
import {YoutubeScreen} from "../../screens/Youtube/YoutubeScreen";

export type  YoutubeNavigatorParamList = {
  [SCREENS.Youtube]: undefined
}

// TODO Animating elements between screens FOR PHOTOS !!
// https://reactnavigation.org/docs/shared-element-transitions/

const Stack = createNativeStackNavigator<YoutubeNavigatorParamList>()

export const YoutubeStack = () => {

  return (
    <Stack.Navigator screenOptions={StackScreenOptions} initialRouteName={SCREENS.Youtube}>
      <Stack.Screen name={SCREENS.Youtube} component={YoutubeScreen}/>
    </Stack.Navigator>
  )
}




