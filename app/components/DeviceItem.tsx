import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {$listItem, $screenPadding} from "../shared/styles";
import {palette, spacing} from "../theme";
import {DeviceStatus} from "../types/device";
import {Zone} from "../types/zone";
import {IconName, ImagePng} from "../assets";
import {IconSvg} from "./IconSvg";
import {responsiveSize} from "../utils/responsive";
import {ListItemTitle} from "./ListItem/ListItemTitle";
import {ListItem} from "@rneui/base";
import {navigate} from "../navigators";
import {SCREENS} from "../screens";
import {DividerGradient} from "./DividerGradient";
import {ListItemSubtitle} from "./ListItem/ListItemSubTitle";
import {ChevronIcon, ChevronIconDir} from "./Header/ChevronIcon";
import {SystemParamPartition} from "../types/systemParams";
import {getDetectorImage} from "../utils/detector-utils";
import {Divider} from "./Divider";

export interface DeviceItemProps {
  item: IDeviceItem;
  status?: DeviceStatus,
  onPress: (event: any) => any;
}

export interface IZoneWithPartitions {
  zone: Zone;
  partitions: SystemParamPartition[];
}

export interface IDeviceItem extends IZoneWithPartitions {
  battery: any;
  rssi: any;
}

export const DeviceItem = ({item}: DeviceItemProps) => {

  const handleZoneFeatures = (zoneId: number) => {
    navigate(SCREENS.ZoneFeatures, {zoneId});
  }

  const detectorImage = getDetectorImage(item.zone);
  const partitionNames = item?.partitions?.map(p => p.name).join(',');


  const renderBattery = (value: number) => {
    // 3000 - 4300 = 100%
    const high = value <= 4300 && value >= 3950;
    const middle = value <= 3950 && value >= 3650;
    const low = value <= 3650 && value >= 3000;
    switch (true) {
      case high:
        return <IconSvg name={IconName.Battery100}/>
      case middle:
        return <IconSvg name={IconName.Battery50}/>
      case low:
        return <IconSvg name={IconName.Battery20}/>
      default:
        return <IconSvg name={IconName.Battery0}/>
    }
  }

  const renderSignal = (value: number) => {
    // -100 - -40 = 100%
    const high = -100 <= value && value <= -80;
    const middle = -80 <= value && value <= -60;
    const low = -60 <= value && value <= -40;
    switch (true) {
      case high:
        return <IconSvg name={IconName.Signal100}/>;
      case middle:
        return <IconSvg name={IconName.Signal50}/>;
      case low:
        return <IconSvg name={IconName.Signal20}/>;
      default:
        return <IconSvg name={IconName.Signal0}/>;
    }
  }

  return (<>
    <ListItem containerStyle={[$listItem]}>
      <Image source={detectorImage || ImagePng.HubBlack} style={styles.image}/>
      <ListItem.Content>
        <ListItem.Title><ListItemTitle title={item?.zone?.name}/></ListItem.Title>
        {partitionNames?.length && <ListItem.Subtitle><ListItemSubtitle title={partitionNames}/></ListItem.Subtitle>}
        <View style={styles.icons}>
          <View style={styles.battery}>
            {renderBattery(item.zone.bat)}
          </View>
          <View>
            {renderSignal(item.zone.rssi)}
          </View>
        </View>
      </ListItem.Content>
      <TouchableOpacity onPress={() => handleZoneFeatures(item?.zone?.id)}>
        <ChevronIcon direction={ChevronIconDir.right} size={24} disabled={true}/>
      </TouchableOpacity>
    </ListItem>
    <View style={[$screenPadding]}><Divider/></View>
  </>);
};

export default DeviceItem;

const styles = StyleSheet.create({
  image: {
    height: responsiveSize(30),
    width: responsiveSize(25),
  },
  battery: {
    paddingTop: spacing.xxs,
    paddingRight: spacing.xs
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
  },
  container: {}
});
