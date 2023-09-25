import React, {FC, useEffect, useState} from "react";
import {EmptyState} from "../../components/EmptyState";
import {PicCodeMode, PinCodeScreenParams, SCREENS} from "../index";
import {HomeTabsParamList} from "../../navigators/BottomTabs";
import {FlatList, StyleSheet} from "react-native";
import {Screen} from "../../components/Screen";
import DeviceUnit from "../../components/DeviceUnit";
import {onNavigationLeave} from "../../hooks/onNavigationLeave";
import {useAppStore} from "../../store";
import {navigate} from "../../navigators";
import {useDeviceEmitter} from "../../hooks/useDeviceEmitter";
import {useTranslation} from "react-i18next";
import {HeaderRightButton} from "../../components/HeaderRightButton";

interface DevicesScreenProps extends HomeTabsParamList {
  navigation: any;
  route?: any;
}

interface HeaderRightProps {
  title: string;
  onPress: any;
}


export const DevicesScreen: FC<DevicesScreenProps> = function DevicesScreen({navigation}: DevicesScreenProps) {

  const {t} = useTranslation();
  const {emitEventScreenParams} = useDeviceEmitter();
  const {devices, getDevices} = useAppStore();
  const [isEmptyState, setIsEmptyState] = useState(false);
  const [role, setRole] = useState();
  const [alerts, setAlerts] = useState<any>([]);

  useEffect(() => {
    navigation.setOptions({
      headerShown: !isEmptyState,
      title: '',
      headerRight: () => <HeaderRightButton onPress={handleAddDevice} title={t('register')} iconName={'plus'}/>
    });
  }, [navigation, isEmptyState]);

  useEffect(() => {
    getDevices();
  }, [getDevices]);

  useEffect(() => {
    if (!devices) {
      setIsEmptyState(true);
    }
  }, []);

  const handleOnPressDelete = (deviceId: string) => {
  }

  const handleAddDevice = () => {
    const mode = PicCodeMode.set;
    const pinCodeParams: PinCodeScreenParams = {
      mode,
      deviceId: ''
    };
    navigate(SCREENS.PinCode, pinCodeParams);
  };

  const handleEnterDevice = (deviceId: string) => {
    const mode = PicCodeMode.enter;
    const pinCodeParams: PinCodeScreenParams = {deviceId, mode};
    navigate(SCREENS.PinCode, pinCodeParams);
  }


  const renderItem = ({item}: any) => {
    return (<DeviceUnit onPress={() => handleEnterDevice(item)} deviceId={item}/>);
  };

  onNavigationLeave(() => {
    // setIsEmptyState(false);
  })

  return (
    <Screen style={styles.center}>
      {!isEmptyState && <FlatList
        data={!!devices ? Object?.keys(devices) : []}
        renderItem={renderItem}
        keyExtractor={(item) => item}
      />}
      {isEmptyState && <EmptyState title={'noDevices'} subTitle={'Click to Register'} onPress={handleAddDevice}/>}
    </Screen>
  );

}


const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center'
  }
});

