import React, {FC, useEffect, useState} from "react";
import {PicCodeMode, PinCodeScreenParams, SCREENS} from "../index";
import {HomeTabsParamList} from "../../navigators/Home/HomeStack";
import {Image, StyleSheet, Text} from "react-native";
import DeviceUnit from "../../components/DeviceUnit";
import {useStore} from "../../store";
import {navigate} from "../../navigators";
import {useNavigation} from "@react-navigation/native";
import {ScreenX} from "../../components";
import {$background} from "../../shared/styles";
import {useApiService} from "../../services/api.service";
import {AvatarHeader} from "../../components/AvatarHeader";


interface DevicesScreenProps extends HomeTabsParamList {
  navigation: any;
  route?: any;
}

interface HeaderRightProps {
  title: string;
  onPress: any;
}


export const DevicesScreen: FC<DevicesScreenProps> = function DevicesScreen(props: DevicesScreenProps) {

  const [devices, setDevices] = useState<any>([]);
  const navigation = useNavigation();
  const {downloadUserImage} = useApiService();
  const {setError, updateFcmTokens, getDevices, uid, userProfile} = useStore(state => state);

  // const handleAddDeviceUnit = () => {
  //   setError('');
  //   const mode = PicCodeMode.set;
  //   const pinCodeParams: PinCodeScreenParams = {
  //     mode,
  //     deviceId: ''
  //   };
  //   navigate(SCREENS.PinCode, pinCodeParams);
  // };

  const handleOnPressDevice = (deviceId: string) => {
    const mode = PicCodeMode.enter;
    const pinCodeParamFs: PinCodeScreenParams = {deviceId, mode};
    navigate(SCREENS.PinCode, pinCodeParamFs);
  }

  const loadDevices = async () => {
    const devices = await getDevices();
    setDevices(devices ? Object?.keys(devices) : []);
  };
  useEffect(() => {
    loadDevices();
    updateFcmTokens();
    // navigate(NAVIGATIONS.AddDeviceStack);
    // navigation.navigate(SCREENS.SelectedDevice);
  }, []);

  const renderItem = ({item}: any) => (<DeviceUnit onPress={() => handleOnPressDevice(item)} deviceId={item}/>);
  return (
    <ScreenX preset={'scroll'} style={$background}>
      <AvatarHeader/>
      {/*<Text style={{color: palette.white}}>devices screen</Text>*/}
      {/*<FlatList*/}
      {/*  data={devices}*/}
      {/*  renderItem={renderItem}*/}
      {/*  keyExtractor={(item) => item}*/}
      {/*/>*/}
    </ScreenX>
  );

}


const styles = StyleSheet.create({
  header: {}
});

