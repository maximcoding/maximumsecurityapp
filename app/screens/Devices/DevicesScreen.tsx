import React, {FC, useCallback, useEffect, useState} from "react";
import {NAVIGATIONS, PicCodeMode, PinCodeScreenParams, SCREENS} from "../index";
import {HomeTabsParamList} from "../../navigators/Home/HomeStack";
import {FlatList, StyleSheet, Text} from "react-native";
import {Screen} from "../../components/Screen";
import DeviceUnit from "../../components/DeviceUnit";
import {useAppStore} from "../../store";
import {navigate} from "../../navigators";
import {useApiService} from "../../services/api.service";
import {UserRole} from "../../types";
import {palette} from "../../theme/themes";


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

  const {setError, updateFcmTokens, getDevices, uid} = useAppStore(state => state);

  const handleUnregisterUnit = (deviceId: string) => {
  }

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

  useEffect(() => {
    updateFcmTokens();
  }, [])

  useEffect(() => {
    getDevices().then(devices => {
      if (!devices) {
        return navigate(NAVIGATIONS.AddDeviceStack);
      }
      setDevices(Object?.keys(devices));
    });
  }, [])


  const renderItem = ({item}: any) => (<DeviceUnit onPress={() => handleOnPressDevice(item)} deviceId={item}/>);

  return (
    <Screen style={styles.center}>
      <Text style={{color: palette.text}}>User UID: {uid}</Text>
      <FlatList
        data={devices}
        renderItem={renderItem}
        keyExtractor={(item) => item}
      />
    </Screen>
  );

}


const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center'
  }
});

