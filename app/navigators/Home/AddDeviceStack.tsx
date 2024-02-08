import {SCREENS} from "../../screens";
import React from "react";
import {createStackNavigator} from "@react-navigation/stack";
import {
  StackModalScreenOptions,
  StackScreenOptions, StackScreenWithBackButtonHeaderTitleOptions,
  StackScreenWithBackButtonOptions, StackScreenWithHeaderOptions, StackTransparentScreenWithHeaderOptions
} from "../options/StackScreenOptions";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {ScanDeviceSN} from "../../screens/Devices/AddDevice/ScanDeviceSN";
import {AddDeviceDetectorPages} from "../../screens/Devices/AddDevice/AddDeviceDetectorPages";
import {AddDeviceDetectorSuccess} from "../../screens/Devices/AddDevice/AddDeviceDetectorSuccess";
import {Instructions} from "../../screens/Devices/Instructions/Instructions";
import {AddBatteryInstructions} from "../../screens/Devices/Instructions/AddBatteryInstructions";
import {PressTamperScreen} from "../../screens/Devices/Instructions/PressTamber/PressTamperScreen";
import {AllProducts} from "../../screens/Devices/AddDevice/AllProducts";

export type AddDeviceStackList = {
  [SCREENS.AddDetectorDevicePagesView]: undefined,
  [SCREENS.AddDetectorDevice]: undefined,
  [SCREENS.AddDetectorDeviceScanSN]: undefined,
  [SCREENS.AddDetectorDeviceSuccess]: undefined
  [SCREENS.AddDetectorDeviceAllProducts]: undefined
  [SCREENS.Instructions]: undefined,
  [SCREENS.InstructionsAddBattery]: undefined,
  [SCREENS.InstructionsPressTamper]: undefined,
}

export type AddDeviceStackScreenProps<T extends keyof AddDeviceStackList> = NativeStackScreenProps<AddDeviceStackList, T>

const Stack = createStackNavigator<AddDeviceStackList>();

export const AddDeviceStack = (props) => {

  return <Stack.Navigator initialRouteName={SCREENS.AddDetectorDevicePagesView}>

    <Stack.Group screenOptions={StackScreenWithBackButtonOptions}>
      <Stack.Screen
        name={SCREENS.AddDetectorDevicePagesView}
        component={AddDeviceDetectorPages}/>
      <Stack.Screen
        name={SCREENS.AddDetectorDeviceScanSN}
        component={ScanDeviceSN}/>
    </Stack.Group>

    <Stack.Group screenOptions={StackScreenWithBackButtonOptions}>
      <Stack.Screen
        name={SCREENS.Instructions}
        component={Instructions}/>
      <Stack.Screen
        name={SCREENS.InstructionsAddBattery}
        component={AddBatteryInstructions}/>
      <Stack.Screen
        name={SCREENS.InstructionsPressTamper}
        component={PressTamperScreen}/>
    </Stack.Group>

    <Stack.Screen
      name={SCREENS.AddDetectorDeviceSuccess}
      component={AddDeviceDetectorSuccess}/>

    <Stack.Screen options={StackScreenWithHeaderOptions}
      name={SCREENS.AddDetectorDeviceAllProducts}
      component={AllProducts}/>

  </Stack.Navigator>
}

