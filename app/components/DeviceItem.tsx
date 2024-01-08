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
import {getDetectorImage} from "../utils/DetectorUtils";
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


  return (<>
    <ListItem containerStyle={[$listItem]}>
      <Image source={detectorImage || ImagePng.HubBlack} style={styles.image}/>
      <ListItem.Content>
        <ListItem.Title><ListItemTitle title={item?.zone?.name}/></ListItem.Title>
        {partitionNames?.length && <ListItem.Subtitle><ListItemSubtitle title={partitionNames}/></ListItem.Subtitle>}
        <View style={styles.icons}>
          <View style={styles.battery}>
            <IconSvg name={IconName.Battery} color={palette.green}/>
          </View>
          <View>
            <IconSvg name={IconName.Signal}/>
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
