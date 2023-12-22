import DeviceItem from "../../../../../components/DeviceItem";
import React, {useEffect, useState} from "react";
import {PicCodeMode, PinCodeScreenParams} from "../../../ControlMenu/AccessSettings/PinCodeScreen";
import {navigate} from "../../../../../navigators";
import {SCREENS} from "../../../../index";
import {IconSvg, ScreenX} from "../../../../../components";
import {AddHubState} from "./AddHubState";
import {AddDevicesButton, AddDeviceState} from "./AddDeviceState";
import {useStore} from "../../../../../store";
import {FlatList, SafeAreaView, View} from "react-native";
import {Zone} from "../../../../../types/zone";
import {DetectorIdNameMap} from "../../../../../types/detectors";
import {DevicePng, IconName} from "../../../../../assets";
import {useTranslation} from "react-i18next";
import {palette, spacing} from "../../../../../theme";
import {Screen} from "../../../../../components/Screen/Screen";
import {$screenPadding} from "../../../../../shared/styles";

export const AllDevices = () => {

  const {hubs, selectedHubId, loadZones, zones} = useStore();
  const {t} = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const [showAddDevices, setShowAddDevices] = useState(false);
  const [showScanDeviceQR, setShowScanHubQR] = useState(false);
  const [allDevices, setAllDevices] = useState<any[]>([]);

  const mapDevices = (zones) => {
    setAllDevices(zones);
    setIsLoading(false);
  }

  const handleOnPressDevice = (item: any) => {
    // const mode = PicCodeMode.enter;
    // const pinCodeParamFs: PinCodeScreenParams = {hubId, mode};
    // navigate(SCREENS.PinCode, pinCodeParamFs);
  }

  useEffect(() => {
    if (isLoading || zones?.length) {
      return mapDevices(zones);
    }
    setIsLoading(true);
    loadZones().then(res => {
      setIsLoading(false);
    });
  }, []);

  useEffect(() => {
    setShowAddDevices(selectedHubId && !allDevices?.length);
  }, [selectedHubId, allDevices]);

  useEffect(() => {
    setShowScanHubQR(!hubs?.length);
  }, [hubs]);


  const renderItem = ({item}: any) => <DeviceItem onPress={handleOnPressDevice} item={item}/>;

  if (showScanDeviceQR && !showAddDevices) {
    return <AddHubState/>
  }

  if (showAddDevices) {
    return <AddDeviceState/>
  }

  return (
    <SafeAreaView style={{flex: 1, paddingVertical: spacing.xxl}}>
      <FlatList
        data={allDevices}
        showsVerticalScrollIndicator={true}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
      />
      <View style={[$screenPadding, {top: spacing.xxl}]}>
        <AddDevicesButton/>
      </View>
    </SafeAreaView>)
}


