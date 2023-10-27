import React from "react"
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import {SCREENS} from "../../screens"
import {StackScreenOptions} from "../options/StackScreenOptions";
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




