import React from "react"
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import {SCREENS} from "../../screens"
import {StackScreenOptions} from "../options/StackScreenOptions";
import {AlertsScreen} from "../../screens/Alerts/AlertsScreen.tsx";

export type NotificationsStackParamList = {
    [SCREENS.Alerts]: undefined
}

const Stack = createNativeStackNavigator<NotificationsStackParamList>()

export const AlertsStack = () => {
    return (
        <Stack.Navigator initialRouteName={SCREENS.Alerts} screenOptions={props => {
            return StackScreenOptions(props)
        }}>
            <Stack.Screen name={SCREENS.Alerts} component={AlertsScreen}/>
        </Stack.Navigator>
    )
}

