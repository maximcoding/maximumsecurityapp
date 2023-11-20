import {FlatList, Text, View} from "react-native";
import {$center, $screenCenter, $textCenter, $textWhite} from "../../shared/styles";
import DeviceUnit from "../../components/DeviceUnit";
import React, {useEffect, useState} from "react";
import {PicCodeMode, PinCodeScreenParams} from "./ControlMenu/AccessSettings/PinCodeScreen";
import {navigate} from "../../navigators";
import {SCREENS} from "../index";
import {useStore} from "../../store";

export const AllDevices = () => {

  const [devices, setDevices] = useState<any>([]);
  const {getDevices} = useStore();

  const handleOnPressDevice = (deviceId: string) => {
    const mode = PicCodeMode.enter;
    const pinCodeParamFs: PinCodeScreenParams = {deviceId, mode};
    navigate(SCREENS.PinCode, pinCodeParamFs);
  }

  const renderItem = ({item}: any) => (<DeviceUnit onPress={() => handleOnPressDevice(item)} deviceId={item}/>);

  const loadDevices = async () => {
    const devices = await getDevices();
    setDevices(devices ? Object?.keys(devices) : []);
  };

  useEffect(() => {
    // loadDevices();
  }, []);

  return (<View>
    {/*<FlatList*/}
    {/*  data={devices}*/}
    {/*  renderItem={renderItem}*/}
    {/*  keyExtractor={(item) => item}*/}
    {/*/>*/}
    <Text style={[$textWhite, $textCenter]}>All Devices Screen TBD</Text>
  </View>)
}
