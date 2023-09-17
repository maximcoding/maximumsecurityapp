import React, {FC, FunctionComponent} from "react"
import {Button, Text, ViewStyle} from "react-native"
import {ScreenX} from "../../components";
import {SCREENS} from "../index";
import {DevicesNavigatorParamList, DevicesNavigatorProps} from "../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {RouteProp} from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";


AsyncStorage.clear();

interface DeviceDetailsRouteParams {
  deviceId: string;
}

interface DeviceDetailsRoute extends RouteProp<DevicesNavigatorParamList, SCREENS.DeviceDetails> {
  params: DeviceDetailsRouteParams | any
}

interface DeviceDetailsScreenProps extends DevicesNavigatorProps<SCREENS.DeviceDetails> {
  navigation: NativeStackNavigationProp<DevicesNavigatorParamList, SCREENS.DeviceDetails, undefined>,
  route: DeviceDetailsRoute;
}
// yQ7neelfT8QAUE9iteZttRbtBsq2
export const DeviceDetails: FC<any> = ({navigation, route}: DeviceDetailsScreenProps) => {

  const {deviceId} = route.params;

  return (
    <ScreenX style={$root} preset="scroll">
      <Text>Device {deviceId} Details</Text>
    </ScreenX>
  )
}

const $root: ViewStyle = {
  flex: 1,
}
