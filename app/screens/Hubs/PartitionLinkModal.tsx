import {
  View,
  useWindowDimensions,
  TextStyle,
  Text,
  TouchableOpacity,
  ViewStyle
} from "react-native";
import DismissableFlatList from "../../components/Dismissable/DismissableFlatList";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {ScreenModal} from "../../components/Screen/ScreenModal";
import {IconSvg} from "../../components";
import {palette} from "../../theme";
import {spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {
  $rowCenter,
  $screenPadding,
  $screenWithPadding,
  $textSmall,
  $textSmallWhite,
  $textWhite
} from "../../shared/styles";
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
import {Loader} from "../../components/Loader";
import {ConfirmModal} from "../../components/Modal/ConfirmModal";

interface PartitionModalRoute {
  params: any
}

interface PartitionLinkModalProps {
  navigation: NativeStackNavigationProp<HubStackScreenList, any>,
  route: PartitionModalRoute;
}

export const PartitionLinkModal = (props: PartitionLinkModalProps) => {

  const params = props.route.params;
  const {t} = useTranslation();
  const {height} = useWindowDimensions();
  const {zonesWithPartitions} = useZoneHelper();

  const [zoneList, setZoneList] = useState<any>([]);
  const [selectedPartition, setSelectedPartition] = useState<any>([]);
  const [isModalVisible, setModalVisible] = useState(false);
  const [itemToRemove, setItemToRemove] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);
  const {updatePartition, selectedHubId, partitions} = useStore();

  const downloadUrl = (deviceId: string, zone) => `images/devices/${deviceId}/${zone.name}`;

  useEffect(() => {
    if (partitions) {
      const found = partitions.find(p => p.id === params.partitionId);
      setSelectedPartition(found);
    }
    setZoneList(zonesWithPartitions);
  }, [zonesWithPartitions]);


  const zoneHasOnePartition = (partitions) => partitions?.length === 1;

  const zonePartitionsNames = useCallback((zone: Zone) => {
    return partitions?.filter(p => !!p.zones)?.map(p => {
      if (p.zones.includes(zone.id.toString())) {
        return p.name;
      }
    }).join(', ');
  }, [partitions]);

  const hideModal = () => {
    setModalVisible(false);
  }

  const confirmRemove = async () => {
    handleRemove(itemToRemove);
    hideModal();
  }

  const isLinked = useCallback((zone: Zone) => selectedPartition?.zones?.includes(zone.id), [selectedPartition]);

  const opacityForLinked: Function = useCallback((zone: Zone) => {
    return {opacity: isLinked(zone) ? 0.9 : 0.2};
  }, [selectedPartition, partitions]);

  const handleRemove = useCallback((zone: Zone) => {
    if (selectedPartition.zones.includes(zone.id)) {
      let zones = selectedPartition.zones.split(',');
      zones = zones.filter(zoneId => zoneId !== zone.id).join(',');
      const obj = {...selectedPartition, zones};
      updatePartition(obj);
      setSelectedPartition(obj);
    }
  }, [selectedPartition]);

  const handleLink = useCallback((zone: Zone) => {
    selectedPartition?.zones?.split(',')?.push(zone.id);
    let zones = selectedPartition?.zones?.length ? selectedPartition?.zones?.split(',') : [];
    zones.push(zone.id);
    zones = zones.join(',');
    const obj = {...selectedPartition, zones};
    updatePartition(obj);
    setSelectedPartition(obj);
  }, [selectedPartition]);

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
                                          title={t('remove')} onPress={() => setItemToRemove(zone)}/>}
            {!isLinked(zone) && <GreenButton title={t('link')} onPress={() => handleLink(zone)}/>}
          </View>

        </View>
      </View>
      <Divider/>
    </View>)
  }

  return (<ScreenModal style={{height}}>

    <ConfirmModal isVisible={isModalVisible} title={'partitionRemoval'}
                  onConfirm={confirmRemove}
                  onDismiss={hideModal}>

      <Text style={$areYouSureTextStyle}>{t('areYouSureYouWantToRemove')}
        <Text style={$removeItemStyle}> {itemToRemove?.name}<Text> ? </Text></Text>
      </Text>

    </ConfirmModal>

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

const $removeItemStyle: TextStyle = {
  ...$textSmall,
  fontWeight: 'bold',
};

const $areYouSureTextStyle: TextStyle = {
  ...$textSmall,
  flex: 1,
  lineHeight: 20,
  justifyContent: 'center',
  paddingTop: spacing.xs,
  fontWeight: '500'
}
