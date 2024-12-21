import {SCREENS} from "../../screens";
import React from "react";
import {createStackNavigator} from "@react-navigation/stack";
import {
    noHeaderOptions,
    StackScreenWithBackButtonHeaderTitleOptions,
} from "../options/StackScreenOptions";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {ScanDetectorSN} from "../../screens/Devices/AddDetector/ScanDetectorSN.tsx";
import {
    AddDeviceBatteryInstructionsPages
} from "../../screens/Devices/AddDetector/AddDeviceBatteryInstructionsPages.tsx";
import {AddBatteryInstructions} from "../../screens/Devices/Instructions/AddBatteryInstructions";
import {PressTamperScreen} from "../../screens/Devices/Instructions/PressTamber/PressTamperScreen";
import {AllProducts} from "../../screens/Devices/AddDetector/AllProducts";
import {AddDetectorSuccess} from "../../screens/Devices/AddDetector/AddDetectorSuccess.tsx";

export type AddDeviceStackList = {
    [SCREENS.AddDeviceBatteryGuide]: undefined,
    [SCREENS.InstructionsAddBattery]: undefined,
    [SCREENS.ScanDetectorSN]: undefined,
    [SCREENS.PressTamperScreen]: undefined,
    [SCREENS.AddDetectorSuccess]: undefined
    [SCREENS.AllProducts]: undefined
}

export type AddDeviceStackScreenProps<T extends keyof AddDeviceStackList> = NativeStackScreenProps<AddDeviceStackList, T>

const Stack = createStackNavigator<AddDeviceStackList>();

export const AddDeviceStack = () => {

    return <Stack.Navigator initialRouteName={SCREENS.AddDeviceBatteryGuide}
                            screenOptions={StackScreenWithBackButtonHeaderTitleOptions}>

        <Stack.Screen name={SCREENS.AddDeviceBatteryGuide} component={AddDeviceBatteryInstructionsPages} options={noHeaderOptions}/>
        <Stack.Screen name={SCREENS.ScanDetectorSN} component={ScanDetectorSN} options={noHeaderOptions}/>
        <Stack.Screen name={SCREENS.InstructionsAddBattery} component={AddBatteryInstructions}/>
        <Stack.Screen name={SCREENS.PressTamperScreen} component={PressTamperScreen}/>

        <Stack.Screen name={SCREENS.AddDetectorSuccess} component={AddDetectorSuccess} options={noHeaderOptions}/>

        <Stack.Screen name={SCREENS.AllProducts} component={AllProducts} options={noHeaderOptions}/>
    </Stack.Navigator>
}

const SuccessScreenOptions = (props: any) => {
    return {
        headerTitle: () => '',
    };
};

