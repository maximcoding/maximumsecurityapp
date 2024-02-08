import DeviceItem from "../../../../../components/DeviceItem";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {AddDevicesButton, AddDeviceState} from "./AddDeviceState";
import {useStore} from "../../../../../store/app.store";
import {Alert, FlatList, SafeAreaView, View} from "react-native";
import {spacing} from "../../../../../theme";
import {$screenPadding} from "../../../../../shared/styles";
import {useZoneHelper} from "../../../../../hooks/useZoneHelper";
import {Loader} from "../../../../../components/Loader";
import {useApiService} from "../../../../../services/api.service";

export const AllDevices = () => {

  const {zones, selectedHubId, partitions} = useStore();
  const {getReportedZones} = useApiService();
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

  const setBatteryAndSignal = useCallback(async () => {
    const res = await getReportedZones(selectedHubId);
    if (res) {
      allDevices.map(obj => {
        const reportedZone = res[obj.zone.id];
        if (reportedZone) {
          obj.zone.battery = reportedZone.battery;
          obj.zone.rssi = reportedZone.rssi;
          return obj;
        }
      })
    }
  }, [allDevices, selectedHubId]);

  useEffect(() => {
    if (!selectedHubId || allDevices?.length) {
      return;
    }
    setBatteryAndSignal();
  }, [selectedHubId, allDevices]);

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
  }, [zones, selectedHubId, partitions, zonesWithPartitions]);

  useEffect(() => {
    setShowAddDevices(selectedHubId && !allDevices?.length);
  }, [selectedHubId, allDevices]);

  useEffect(() => {
    if (!allDevices || !selectedHubId) {
      return;
    }
    try {
      getReportedZones(selectedHubId).then(res => {
        if (res) {
          allDevices.map(obj => {
            const reportedZone = res[obj.zone.id];
            if (reportedZone) {
              obj.zone.battery = reportedZone.battery;
              obj.zone.rssi = reportedZone.rssi;
              return obj;
            }
          })
        }
      });
    } catch (e) {
      Alert.alert(e);
    }
  }, [selectedHubId, allDevices]);


  if (isLoading) {
    return <Loader/>
  }

  if (showAddDevices) {
    return <AddDeviceState/>
  }

  const renderItem = ({item}: any) => <DeviceItem item={item} onPress={handleOnPressDevice}/>;

  return (<SafeAreaView style={{flex: 1, paddingBottom: spacing.xxl, paddingTop: spacing.md}}>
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


