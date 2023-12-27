import DeviceItem, {IDeviceItem} from "../../../../../components/DeviceItem";
import React, {useEffect, useRef, useState} from "react";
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
import {DevicePng} from "../../../../../assets";
import {DetectorIdNameMap, DetectorNameEnum, DetectorType, DetectorTypeId} from "../../../../../types/detectors";
import {decimalTypeToHex, getDetectorImage} from "../../../../../utils/DetectorUtils";

export const AllDevices = () => {

  const {t} = useTranslation();
  const {hubs, zones, selectedHubId, partitions} = useStore();
  const [isLoading, setIsLoading] = useState(true);
  const [showAddDevices, setShowAddDevices] = useState(false);
  const [allDevices, setAllDevices] = useState<any[]>([]);
  const [zoneMap, setZoneMap] = useState<any>({});
  const [partitionMap, setPartitionMap] = useState<any>({});
  const handleOnPressDevice = (item: any) => {
    // const mode = PicCodeMode.enter;
    // const pinCodeParamFs: PinCodeScreenParams = {hubId, mode};
    // navigate(SCREENS.PinCode, pinCodeParamFs);
  }

  const setHelpers = (zones: Zone[], partitions: SystemParamPartition[]) => {
    const zoneHelperMap = zones.reduce((zoneMap, zone) => {
      if (zone.detector) {
        return {
          ...zoneMap,
          [+zone.id]: zone,
        }
      }
    }, {});
    setZoneMap(zoneHelperMap);
    const partitionMap = partitions.reduce((res, part: SystemParamPartition) => {
      const zoneIds = part.zones.split(',').map(Number);
      return zoneIds.reduce((res, zoneId: number) => {
        if (!res) {
          res = {};
        }
        if (!res[zoneId]) {
          res[zoneId] = [];
        }
        res[zoneId].push(part);
        return res;
      }, {});
    }, {});
    setPartitionMap(partitionMap)
  }

  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
    }
    setHelpers(zones, partitions);

    const items = zones.map((zone: Zone) => {
      const item: IDeviceItem = {
        partitions: partitionMap[zone.id],
        zone: zone,
        rssi: 'a',
        battery: 'a',
      }
      return item;
    });
    setAllDevices(items);
    setIsLoading(false);
  }, [zones, selectedHubId]);

  useEffect(() => {
    setShowAddDevices(selectedHubId && !allDevices?.length);
  }, [selectedHubId, allDevices]);


  const renderItem = ({item}: any) => {
    return <DeviceItem
      item={item}
      onPress={handleOnPressDevice}
    />
  };


  if (isLoading) {
    return <Spinner/>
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


