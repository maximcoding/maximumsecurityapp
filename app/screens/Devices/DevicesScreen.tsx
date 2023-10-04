import React, {FC, useEffect, useState} from "react";
import {EmptyState} from "../../components/EmptyState";
import {PicCodeMode, PinCodeScreenParams, SCREENS} from "../index";
import {HomeTabsParamList} from "../../navigators/Home/HomeStack";
import {FlatList, StyleSheet} from "react-native";
import {Screen} from "../../components/Screen";
import DeviceUnit from "../../components/DeviceUnit";
import {useAppStore} from "../../store";
import {navigate} from "../../navigators";
import {useDeviceEmitter} from "../../hooks/useDeviceEmitter";
import {useTranslation} from "react-i18next";
import {HeaderRightButton} from "../../components/HeaderRightButton";
import {useApiService} from "../../services/api.service";
import {UserProfile} from "../../types/userProfile";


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
  const {getMessagingToken, getUserProfile, updateUserProfile} = useApiService();
  const {emitEventScreenParams} = useDeviceEmitter();
  const {devices, getDevices, setError, updateFcmTokens} = useAppStore(state => state);
  const [isEmptyState, setIsEmptyState] = useState(false);
  const [role, setRole] = useState();
  const [alerts, setAlerts] = useState<any>([]);

  const handleUnregisterUnit = (deviceId: string) => {
  }

  const handleAddDeviceUnit = () => {
    setError('');
    const mode = PicCodeMode.set;
    const pinCodeParams: PinCodeScreenParams = {
      mode,
      deviceId: ''
    };
    navigate(SCREENS.PinCode, pinCodeParams);
  };

  const handleOnPressDevice = (deviceId: string) => {
    const mode = PicCodeMode.enter;
    const pinCodeParamFs: PinCodeScreenParams = {deviceId, mode};
    navigate(SCREENS.PinCode, pinCodeParamFs);
  }

  useEffect(() => {
    navigation.setOptions({
      headerShown: !!devices,
      title: '',
      headerRight: () => <HeaderRightButton onPress={handleAddDeviceUnit} title={t('register')} iconName={'plus'}/>
    });
  }, [navigation, isEmptyState]);

  useEffect(() => {
    updateFcmTokens();
  }, [])

  useEffect(() => {
    getDevices().then((res: any) => {
      if (!res) {
        setIsEmptyState(true);
      }
    });
  }, []);


  const renderItem = ({item}: any) => {
    return (<DeviceUnit onPress={() => handleOnPressDevice(item)} deviceId={item}/>);
  };

  const renderEmptyState = () => {
    return isEmptyState &&
      <EmptyState title={'noRegisterDevices'} subTitle={'pressToRegister'} onPress={handleAddDeviceUnit}/>;
  }

  return (
    <Screen style={styles.center}>
      {!isEmptyState && <FlatList
        data={!!devices ? Object?.keys(devices) : []}
        renderItem={renderItem}
        keyExtractor={(item) => item}
      />}
      {renderEmptyState()}
    </Screen>
  );

}


const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center'
  }
});

