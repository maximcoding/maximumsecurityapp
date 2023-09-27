import React from "react"
import {PinCodeScreen, SCREENS} from "../../screens"
import {createStackNavigator} from '@react-navigation/stack';
import {AddDeviceScreen} from "../../screens/Devices/AddDeviceScreen";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {DevicesScreen} from "../../screens/Devices/DevicesScreen";
import {SelectRoleScreen} from "../../screens/Devices/SelectRoleScreen";
import {ModalScreenOptions, StackScreenOptions, StackScreenWithBackOptions} from "../options/StackScreenOptions";

export type DevicesNavigatorParamList = {
  [SCREENS.Devices]: undefined
  [SCREENS.AddDevice]: undefined
  [SCREENS.PinCode]: undefined
  [SCREENS.SelectRole]: undefined
}

const Stack = createStackNavigator();

export type DevicesNavigatorProps<T extends keyof DevicesNavigatorParamList> = NativeStackScreenProps<DevicesNavigatorParamList, T>

export const DevicesStack = () => {
  return (
    <Stack.Navigator
      screenOptions={StackScreenOptions}
      initialRouteName={SCREENS.Devices}>
      <Stack.Screen name={SCREENS.Devices} component={DevicesScreen as any}/>
      <Stack.Group screenOptions={ModalScreenOptions}>
        <Stack.Screen options={StackScreenWithBackOptions} name={SCREENS.PinCode} component={PinCodeScreen as any}/>
        <Stack.Screen options={StackScreenWithBackOptions} name={SCREENS.AddDevice} component={AddDeviceScreen as any}/>
        <Stack.Screen options={StackScreenWithBackOptions} name={SCREENS.SelectRole}
                      component={SelectRoleScreen as any}/>
      </Stack.Group>
    </Stack.Navigator>
  )
}


