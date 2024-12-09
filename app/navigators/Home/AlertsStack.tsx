import React from "react"
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import {SCREENS} from "../../screens"
import {HalfStackModalScreenOptions, StackModalScreenOptions, StackScreenOptions} from "../options/StackScreenOptions";
import {AlertsScreen} from "../../screens/Alerts/AlertsScreen.tsx";
import {HubListModal} from "../../screens/Hubs/HubListModal.tsx";

export type NotificationsStackParamList = {
    [SCREENS.Alerts]: undefined
    [SCREENS.HubListModal]: undefined
}

const Stack = createNativeStackNavigator<NotificationsStackParamList>()

export const AlertsStack = () => {
    return (
        <Stack.Navigator initialRouteName={SCREENS.Alerts}
                         screenOptions={props => {return StackScreenOptions(props)}}>
            <Stack.Screen name={SCREENS.Alerts} component={AlertsScreen}/>
            <Stack.Group screenOptions={StackModalScreenOptions}>
                <Stack.Screen name={SCREENS.HubListModal} component={HubListModal}/>
            </Stack.Group>
        </Stack.Navigator>
    )
}

