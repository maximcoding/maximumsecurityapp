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
import {decimalTypeToHex} from "../../../../../utils/DetectorUtils";

export const AllDevices = () => {

  const {t} = useTranslation();
  const {hubs, zones, selectedHubId, partitions} = useStore();
  const [isLoading, setIsLoading] = useState(true);
  const [showAddDevices, setShowAddDevices] = useState(false);
  const [showScanDeviceQR, setShowScanHubQR] = useState(false);
  const [allDevices, setAllDevices] = useState<any[]>([]);
  const [zoneHelperMap, setZoneHelperMap] = useState<any>({});
  const handleOnPressDevice = (item: any) => {
    // const mode = PicCodeMode.enter;
    // const pinCodeParamFs: PinCodeScreenParams = {hubId, mode};
    // navigate(SCREENS.PinCode, pinCodeParamFs);
  }

  const setPartitionToZone = (zones: Zone[]) => {

    const zoneHelperMap = zones.reduce((zoneMap, zone) => {
      if (zone.detector) {
        return {
          ...zoneMap,
          [+zone.id]: zone,
        }
      }
    }, {});

    partitions.forEach((partition: SystemParamPartition) => {
      const zoneIds = partition.zones?.split(',').map(Number);
      if (zoneIds) {
        zoneIds.forEach((zoneId: number) => {
          const zoneObj: any = zoneHelperMap[zoneId + ''];
          if (zoneObj) {
            if (!zoneObj?.partitions) {
              zoneObj.partitions = [];
            }
            zoneObj?.partitions?.push(partition);
          }
        });
      }
    });
    setZoneHelperMap(zoneHelperMap);
  }

  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
    }
    setPartitionToZone(zones);
    const items = zones.map((zone: Zone) => {
      const hexType: DetectorType = decimalTypeToHex(zone.detector.type);
      const detectorName = DetectorIdNameMap[hexType];
      const zoneName = zoneHelperMap[zone?.id]?.name;
      const item: IDeviceItem = {
        detectorName,
        detectorImage: DevicePng[DetectorIdNameMap[hexType]],
        partitionName: zoneHelperMap[zone?.id]?.partitions?.join(','),
        zoneName,
        zoneId: zone.id,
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

  useEffect(() => {
    setShowScanHubQR(!hubs?.length);
  }, [hubs]);


  const renderItem = ({item}: any) => {
    return <DeviceItem
      item={item}
      onPress={handleOnPressDevice}
    />
  };


  if (isLoading) {
    return <Spinner/>
  }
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


