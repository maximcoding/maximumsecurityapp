import DeviceItem, {IDeviceItem} from "../../../../../components/DeviceItem";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {AddHubState} from "./AddHubState";
import {AddDevicesButton, AddDeviceState} from "./AddDeviceState";
import {useStore} from "../../../../../store";
import {FlatList, SafeAreaView, View} from "react-native";
import {useTranslation} from "react-i18next";
import {spacing} from "../../../../../theme";
import {$screenPadding} from "../../../../../shared/styles";
import {Spinner} from "../../../../../components/Spinner";
import {SystemParamPartition} from "../../../../../types/systemParams";
import {Zone} from "../../../../../types/zone";
import {useZoneHelper} from "../../../../../hooks/useZoneHelper";

export const AllDevices = () => {

  const {t} = useTranslation();
  const {zones, selectedHubId, partitions} = useStore();

  const {zonesWithPartitions} = useZoneHelper();
  const [isLoading, setIsLoading] = useState(true);
  const [showAddDevices, setShowAddDevices] = useState(false);
  const [allDevices, setAllDevices] = useState<any[]>([]);

  const handleOnPressDevice = (item: any) => {
    // const mode = PicCodeMode.enter;
    // const pinCodeParamFs: PinCodeScreenParams = {hubId, mode};
    // navigate(SCREENS.PinCode, pinCodeParamFs);
  }

  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
    }
    if (!selectedHubId || !zones?.length || !partitions?.length) {
      setIsLoading(false);
      return;
    }
    setAllDevices(zonesWithPartitions);
    setIsLoading(false);
  }, [zones, selectedHubId, partitions]);

  useEffect(() => {
    setShowAddDevices(selectedHubId && !allDevices?.length);
  }, [selectedHubId, allDevices]);


  if (isLoading) {
    return <Spinner/>
  }

  if (showAddDevices) {
    return <AddDeviceState/>
  }

  const renderItem = ({item}: any) => <DeviceItem item={item} onPress={handleOnPressDevice}/>;

  return (<SafeAreaView style={{flex: 1, paddingVertical: spacing.xxl}}>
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


