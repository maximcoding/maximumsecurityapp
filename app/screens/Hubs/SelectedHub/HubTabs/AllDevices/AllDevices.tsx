import DeviceItem from "../../../../../components/DeviceItem";
import React, {useEffect, useRef, useState} from "react";
import {AddDevicesButton, AddDeviceState} from "./AddDeviceState";
import {useStore} from "../../../../../store";
import {FlatList, SafeAreaView, View} from "react-native";
import {useTranslation} from "react-i18next";
import {spacing} from "../../../../../theme";
import {$screenPadding} from "../../../../../shared/styles";
import {Spinner} from "../../../../../components/Spinner";
import {useZoneHelper} from "../../../../../hooks/useZoneHelper";
import {Loader} from "../../../../../components/Loader";

export const AllDevices = () => {

  const {zones, selectedHubId, partitions} = useStore();

  const {zonesWithPartitions} = useZoneHelper();
  const [showAddDevices, setShowAddDevices] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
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
    setIsLoading(false);
    setAllDevices(zonesWithPartitions);
  }, [zones, selectedHubId, partitions]);

  useEffect(() => {
    setShowAddDevices(selectedHubId && !allDevices?.length);
  }, [selectedHubId, allDevices]);


  if (isLoading) {
    return <Loader/>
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
    {selectedHubId &&
      <View style={[$screenPadding, {height: 0}]}>
        <AddDevicesButton/>
      </View>}
  </SafeAreaView>)
}


