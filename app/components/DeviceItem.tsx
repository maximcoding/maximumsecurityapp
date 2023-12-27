import React, {ReactNode} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {$listItem} from "../shared/styles";
import {palette, spacing} from "../theme";
import {DeviceStatus} from "../types/device";
import {Zone} from "../types/zone";
import {DevicePng, IconName} from "../assets";
import {DetectorIdNameMap, DetectorNameEnum, DetectorType} from "../types/detectors";
import {IconSvg} from "./IconSvg";
import {useTranslation} from "react-i18next";
import {responsiveSize} from "../utils/responsive";
import {ListItemTitle} from "./ListItem/ListItemTitle";
import {ListItem} from "@rneui/base";
import {navigate} from "../navigators";
import {NAVIGATIONS} from "../screens";
import {DividerGradient} from "./DividerGradient";
import {ListItemSubtitle} from "./ListItem/ListItemSubTitle";
import {ChevronIcon, ChevronIconDir} from "./Header/ChevronIcon";
import {useStore} from "../store";
import {SystemParamPartition} from "../types/systemParams";
import {decimalTypeToHex, getDetectorImage, getDetectorName} from "../utils/DetectorUtils";

export interface DeviceItemProps {
  item: IDeviceItem;
  status?: DeviceStatus,
  onPress: (event: any) => any;
}

export interface IDeviceItem {
  zone: Zone;
  partitions: SystemParamPartition[];
  battery: any;
  rssi: any;
}

export const DeviceItem = ({item}: DeviceItemProps) => {
  const handleOnPress = () => navigate(NAVIGATIONS.SettingsStack);
  const detectorImage = getDetectorImage(item.zone);
  const partitionNames = item?.partitions?.map(p => p.name).join(',');
  return (<>
    <ListItem
      onPress={handleOnPress}
      containerStyle={[$listItem]}>
      <Image source={detectorImage} style={styles.image}/>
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
      <ChevronIcon direction={ChevronIconDir.right} size={24} disabled={true}/>
    </ListItem>
    <DividerGradient/>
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
