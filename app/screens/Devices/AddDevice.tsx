import React, {FC, useState} from "react"
import {ViewStyle} from "react-native"
import {SCREENS} from "../index";
import {DevicesNavigatorProps} from "../../navigators";
import {Screen} from "../../components/Screen";
import {Button, TextInput} from "../../components";
import {useDevicesStore} from "../../store";

interface AddDeviceScreenProps extends DevicesNavigatorProps<SCREENS.AddDevice> {
}


// Users devices Screen:
// 1. Should have device registration

//  Register with: device id ( scan / manually ) + personal 4 digit code
// User add devices ( 4 digits )
//  users/acl -> add code from device ( 4 digits ) - role “tech”

export const AddDevice: FC<any> = function AddDeviceScreen({navigation}: AddDeviceScreenProps) {

  const [deviceId, setDeviceId] = useState('');
  const [code, setCode] = useState('');
  const {register} = useDevicesStore();

  const onPress = () => {
    register(deviceId, parseInt(code));
  }
  return (<Screen>
    <TextInput value={deviceId} placeholder={'deviceId'} onChange={(value) => setDeviceId(value)}/>
    <TextInput value={code} placeholder={'code'} onChange={(value) => setCode(value)}/>
    <Button onPress={() => onPress()} name={'add'}/>
  </Screen>)
}

const $root: ViewStyle = {
  flex: 1,
}
