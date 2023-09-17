import React from "react"
import {DeviceDetails, SCREENS} from "../screens"
import {Devices} from "../screens/Devices/Devices"
import {createStackNavigator} from '@react-navigation/stack';
import {AddDevice} from "../screens/Devices/AddDevice";
import {NativeStackScreenProps} from "@react-navigation/native-stack";

export type DevicesNavigatorParamList = {
  [SCREENS.DeviceList]: undefined
  [SCREENS.DeviceDetails]: undefined
  [SCREENS.AddDevice]: undefined
}

const RootStack = createStackNavigator();

export type DevicesNavigatorProps<T extends keyof DevicesNavigatorParamList> = NativeStackScreenProps<DevicesNavigatorParamList, T>


export const DevicesNavigator = () => {

  return (
    <RootStack.Navigator screenOptions={{headerShown: true}}
                         initialRouteName={SCREENS.DeviceList}>
      <RootStack.Screen name={SCREENS.DeviceList} component={Devices}/>
      <RootStack.Screen name={SCREENS.DeviceDetails} component={DeviceDetails}/>
      <RootStack.Group screenOptions={{presentation: 'modal'}}>
        <RootStack.Screen name={SCREENS.AddDevice} component={AddDevice}/>
      </RootStack.Group>
    </RootStack.Navigator>
  )
}
