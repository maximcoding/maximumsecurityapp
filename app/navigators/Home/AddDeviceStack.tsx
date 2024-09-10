import {SCREENS} from "../../screens";
import React from "react";
import {createStackNavigator} from "@react-navigation/stack";
import {
    StackScreenWithBackButtonOptions, StackScreenWithHeaderOptions,
} from "../options/StackScreenOptions";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {ScanDeviceSN} from "../../screens/Devices/AddDetector/ScanDeviceSN";
import {AddDetectorGuidePages} from "../../screens/Devices/AddDetector/AddDetectorGuidePages.tsx";
import {AddDetectorSuccess} from "../../screens/Devices/AddDetector/AddDetectorSuccess.tsx";
import {Instructions} from "../../screens/Devices/Instructions/Instructions";
import {AddBatteryInstructions} from "../../screens/Devices/Instructions/AddBatteryInstructions";
import {PressTamperScreen} from "../../screens/Devices/Instructions/PressTamber/PressTamperScreen";
import {AllProducts} from "../../screens/Devices/AddDetector/AllProducts";
import {ScanDetectorPages} from "../../screens/Devices/AddDetector/ScanDetectorPages.tsx";

export type AddDeviceStackList = {
    [SCREENS.AddDetectorGuidePages]: undefined,
    [SCREENS.ScanDetectorPages]: undefined,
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

export const AddDeviceStack = () => {

    return <Stack.Navigator initialRouteName={SCREENS.AddDetectorGuidePages}>

        <Stack.Group>
            <Stack.Screen
                options={{headerShown: false}}
                name={SCREENS.AddDetectorGuidePages}
                component={AddDetectorGuidePages}/>
        </Stack.Group>

        <Stack.Group screenOptions={StackScreenWithBackButtonOptions}>
            <Stack.Screen
                name={SCREENS.ScanDetectorPages}
                component={ScanDetectorPages}/>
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
            component={AddDetectorSuccess}/>

        <Stack.Screen options={StackScreenWithHeaderOptions}
                      name={SCREENS.AddDetectorDeviceAllProducts}
                      component={AllProducts}/>

    </Stack.Navigator>
}

