import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {SCREENS, SettingsScreen} from "../../screens"
import {createStackNavigator} from "@react-navigation/stack";
import {DevicesNavigatorParamList} from "./DevicesStack";
import {StackScreenOptions} from "../options/StackScreenOptions";
import {Languages} from "../../screens/Languages";
import {NotificationsScreen} from "../../screens/Notifications/NotifactionsScreen";

export type NotificationsStackParamList = {
  [SCREENS.Notifications]: undefined
}

const Stack = createNativeStackNavigator<NotificationsStackParamList>()
export const NotificationsStack = () => {
  return (
    <Stack.Navigator screenOptions={StackScreenOptions}
                     initialRouteName={SCREENS.Notifications}>
      <Stack.Screen name={SCREENS.Notifications} component={NotificationsScreen}/>

    </Stack.Navigator>
  )
}




