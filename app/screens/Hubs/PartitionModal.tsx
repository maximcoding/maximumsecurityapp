import {
  View,
  useWindowDimensions,
  TextStyle,
  Text,
  TouchableOpacity,
  ViewStyle
} from "react-native";
import DismissableFlatList from "../../components/Dismissable/DismissableFlatList";

import React, {useCallback, useEffect, useState} from "react";
import {ScreenModal} from "../../components/Screen/ScreenModal";
import {IconSvg} from "../../components";
import {palette} from "../../theme";
import {spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {$rowCenter, $screenPadding, $screenWithPadding, $textSmallWhite, $textWhite} from "../../shared/styles";
import {useStore} from "../../store/app.store";
import {CameraImage} from "../../components/CameraImage";
import {HubStackScreenList} from "../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {IconName} from "../../assets";
import {IconSize} from "../../theme/sizing";
import {GreenButton} from "../../components/Buttons/GreenButton";
import {useZoneHelper} from "../../hooks/useZoneHelper";
import {IZoneWithPartitions} from "../../components/DeviceItem";
import {Divider} from "../../components/Divider";
import {Zone} from "../../types/zone";
import {RedButton} from "../../components/Buttons/RedButton";
import {fi, is} from "date-fns/locale";
import {SystemParamPartition} from "../../types/systemParams";
import {Loader} from "../../components/Loader";
import {Spinner} from "../../components/Spinner";
import {Screen} from "../../components/Screen/Screen";

interface PartitionModalRoute {
  params: any
}

interface PartitionModalProps {
  navigation: NativeStackNavigationProp<HubStackScreenList, any>,
  route: PartitionModalRoute;
}

export const PartitionModal = (props: PartitionModalProps) => {

  const params = props.route.params;
  const {t} = useTranslation();
  const {height} = useWindowDimensions();
  const {updatePartition, isLoading, selectedHubId} = useStore();
  const {partitions} = useStore();
  const {zonesWithPartitions} = useZoneHelper();

  const [zoneList, setZoneList] = useState<any>([]);
  const [selectedPartition, setSelectedPartition] = useState<any>([]);

  const downloadUrl = (deviceId: string, zone) => `images/devices/${deviceId}/${zone.name}`

  useEffect(() => {
    if (partitions) {
      const found = partitions.find(p => p.id === params.partitionId);
      setSelectedPartition(found);
    }
    setZoneList(zonesWithPartitions);
  }, [zonesWithPartitions]);

  // const handleRemoveHub = async (hubId: string) => removeHubDevice(hubId);

  const zoneHasOnePartition = (partitions) => partitions?.length === 1;

  const zonePartitionsNames = (zone: Zone) => {
    return partitions?.filter(p => !!p.zones)?.map(p => {
      if (p.zones.includes(zone.id.toString())) {
        return p.name;
      }
    }).join(', ');
  }
  const isLinked = (zone: Zone) =>
    selectedPartition?.zones?.includes(zone.id);

  const opacityForLinked: Function = useCallback((zone: Zone) => {
    return {opacity: isLinked(zone) ? 0.9 : 0.2};
  }, [selectedPartition, partitions]);

  const handleRemove = (zone: Zone) => {
    if (selectedPartition.zones.includes(zone.id)) {
      let zones = selectedPartition.zones.split(',');
      zones = zones.filter(zoneId => zoneId !== zone.id).join(',');
      const obj = {...selectedPartition, zones};
      updatePartition(obj);
      setSelectedPartition(obj);
    }
  }

  const handleLink = (zone: Zone) => {
    selectedPartition?.zones?.split(',')?.push(zone.id);
    let zones = selectedPartition?.zones?.length ? selectedPartition?.zones?.split(',') : [];
    zones.push(zone.id);
    zones = zones.join(',');
    const obj = {...selectedPartition, zones};
    updatePartition(obj);
    setSelectedPartition(obj);
  }

  const renderItem = ({item}) => {
    const {zone, partitions} = item as IZoneWithPartitions;
    return (<View style={[$screenPadding, {flex: 1}]}>
      <View style={[$rowCenter, {paddingVertical: spacing.md}]}>
        <View style={[$content]}>
          <View style={[$imageContainer]}>
            <CameraImage
              downloadUrl={downloadUrl(selectedHubId, zone)}
              style={opacityForLinked(zone)}/>
          </View>
          <View style={[$contentText, opacityForLinked(zone)]}>
            <View style={{flex: 1}}>
              <Text style={$textWhite}>{zone.name}</Text>
              <Text style={$textSmallWhite}>{zonePartitionsNames(zone)}</Text>
            </View>
          </View>

          <View style={{justifyContent: 'flex-end'}}>
            {isLinked(zone) && <RedButton disabled={zoneHasOnePartition(partitions)}
                                          title={t('remove')} onPress={() => handleRemove(zone)}/>}
            {!isLinked(zone) && <GreenButton title={t('link')} onPress={() => handleLink(zone)}/>}
          </View>
        </View>
      </View>
      <Divider/>
    </View>)
  }

  return (<ScreenModal style={{height}}>
    <View style={[$rowCenter, {paddingTop: spacing.xxl, ...$screenPadding}]}>
      <Text style={$partitionName}>{selectedPartition?.name}</Text>
      {<TouchableOpacity onPress={() => {
      }}>
        <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
      </TouchableOpacity>}
    </View>
    {isLoading && <Loader/>}
    <View style={{flex: 1}}>
      <DismissableFlatList
        data={zoneList}
        showsVerticalScrollIndicator={true}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  </ScreenModal>)
}

const $partitionName: TextStyle = {
  ...$textSmallWhite,
  fontWeight: 'bold',
  flex: 1,
  padding: 1
}
const $imageContainer: ViewStyle = {paddingRight: spacing.md};
const $content: ViewStyle = {flexDirection: 'row', flex: 1};
const $contentText: ViewStyle = {paddingRight: spacing.md, flex: 1};



