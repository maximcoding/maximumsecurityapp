import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {$listItem} from "../shared/styles";
import {palette, spacing} from "../theme";
import {DeviceStatus} from "../types/device";
import {Zone} from "../types/zone";
import {DevicePng, IconName} from "../assets";
import {DetectorIdNameMap} from "../types/detectors";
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

export interface HubUnitProps {
  item: Zone;
  status?: DeviceStatus,
  onPress: (event: any) => any;
}

export const DeviceItem = ({item}: HubUnitProps) => {
  const {t} = useTranslation();
  const image = (zone: Zone) => DevicePng[DetectorIdNameMap[zone.detector?.type]];
  const name = (zone: Zone) => zone?.name || t('zone') + ' ' + zone['id'];

  const detector = {
    name: name(item),
    image: image(item),
    partition: 'partition name',
    batteryIcon: <IconSvg name={IconName.Battery} color={palette.green}/>,
    signalIcon: <IconSvg name={IconName.Signal}/>
  }
  const handleOnPress = () => navigate(NAVIGATIONS.SettingsStack);

  return (<>
    <ListItem
      onPress={handleOnPress}
      containerStyle={[$listItem]}>
      <Image source={detector.image} style={styles.image}/>
      <ListItem.Content>
        <ListItem.Title><ListItemTitle title={detector.name}/></ListItem.Title>
        <ListItem.Subtitle><ListItemSubtitle title={t(detector.partition)}/></ListItem.Subtitle>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          alignContent: 'center',
          justifyContent: 'center',
        }}>
          <View style={{paddingTop: spacing.xxs, paddingRight: spacing.xs}}>
            <IconSvg name={IconName.Battery}/>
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
  container: {}
});
