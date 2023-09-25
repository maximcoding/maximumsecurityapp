import React from "react"
import {
  DeviceDetailsScreen, deviceDetailsScreenOptions,
  DeviceDetailsScreenParams,
  DeviceDetailsScreenProps, DeviceDetailsScreenRoute,
  PinCodeScreen,
  SCREENS
} from "../screens"
import {createStackNavigator} from '@react-navigation/stack';
import {AddDeviceScreen} from "../screens/Devices/AddDeviceScreen";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {DevicesScreen} from "../screens/Devices/DevicesScreen";
import {palette} from "../theme/themes";
import {useAppStore} from "../store";
import {SelectRoleScreen} from "../screens/Devices/SelectRoleScreen";
import {StackHeaderOptions} from "@react-navigation/stack/lib/typescript/src/types";
import {$headerBackTitleStyle, $headerTitleStyle, $textStyle} from "../shared/styles";
import {Button} from "../components";
import {spacing} from "../theme";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {IconSize} from "../theme/sizing";
import {Text, TouchableOpacity} from "react-native";

export type DevicesNavigatorParamList = {
  [SCREENS.Devices]: undefined
  [SCREENS.DeviceDetails]: undefined
  [SCREENS.AddDevice]: undefined
  [SCREENS.PinCode]: undefined
  [SCREENS.SelectRole]: undefined
}

const Stack = createStackNavigator();

export type DevicesNavigatorProps<T extends keyof DevicesNavigatorParamList> = NativeStackScreenProps<DevicesNavigatorParamList, T>


const screenOptions: any = {
  headerShown: false,
  headerTitleStyle: {
    ...$headerTitleStyle,
  },
  headerStyle: {
    backgroundColor: palette.background,
  },
};

const screenWithBackButtonOptions: any = {
  ...screenOptions,
  headerShown: true,
  headerBackTitleStyle: $headerBackTitleStyle,
  headerBackImage: () => (
    <SimpleLineIcon style={{
      paddingRight: spacing.xxs,
      paddingLeft: spacing.xs,
    }} name={'arrow-left'} color={palette.icon} size={IconSize.BackButton}/>
  ),
}

const screenAsModalOptions: any = {
  presentation: 'modal',
  unmountOnBlur: true,
  ...screenWithBackButtonOptions,
};


export const DevicesNav = () => {

  return (
    <Stack.Navigator
      screenOptions={screenOptions}
      initialRouteName={SCREENS.Devices}>
      <Stack.Screen name={SCREENS.Devices} component={DevicesScreen as any}/>
      <Stack.Screen options={deviceDetailsScreenOptions} name={SCREENS.DeviceDetails} component={DeviceDetailsScreen}/>
      <Stack.Screen options={screenWithBackButtonOptions} name={SCREENS.PinCode} component={PinCodeScreen as any}/>
      <Stack.Group screenOptions={screenAsModalOptions}>
        <Stack.Screen name={SCREENS.AddDevice} component={AddDeviceScreen as any}/>
        <Stack.Screen name={SCREENS.SelectRole} component={SelectRoleScreen as any}/>
      </Stack.Group>
    </Stack.Navigator>
  )
}


