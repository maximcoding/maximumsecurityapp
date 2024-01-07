import {ImageStyle, View, ScrollView, useWindowDimensions, TextStyle, Text, TouchableOpacity} from "react-native";
import React, {useEffect, useState} from "react";
import {ScreenModal} from "../../components/Screen/ScreenModal";
import {IconSvg, ScreenX} from "../../components";
import {responsiveSize} from "../../utils/responsive";
import {palette} from "../../theme";
import {spacing} from "../../theme";
import {normalize} from "@rneui/themed";
import {useTranslation} from "react-i18next";
import {DividerGradient} from "../../components/DividerGradient";
import {$rowCenter, $screenPadding, $textSmallWhite, $textWhite} from "../../shared/styles";
import {useStore} from "../../store";
import {ZonePicture} from "../../components/ZonePicture";
import {HubStackScreenList} from "../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {IconName} from "../../assets";
import {IconSize} from "../../theme/sizing";
import {RedButton} from "../../components/Buttons/RedButton";
import {GreenButton} from "../../components/Buttons/GreenButton";
import {Zone} from "../../types/zone";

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
  const {zones, partitions} = useStore();

  const [zoneList, setZoneList] = useState<any>([]);
  const [partition, setPartition] = useState<any>([]);

  useEffect(() => {
    if (partitions) {
      const found = partitions.find(p => p.id === params.partitionId);
      setPartition(found);
    }
    setZoneList(zones);
  }, [zones]);

  // const handleRemoveHub = async (hubId: string) => removeHubDevice(hubId);

  return (<ScreenX>
    <ScreenModal style={{...$screenPadding, height}}>

      <DividerGradient/>

      <ScrollView style={{flex: 1}}>
        <View style={[$rowCenter, $screenPadding, {paddingTop: spacing.md}]}>
          <Text style={[$textSmallWhite, {fontWeight: 'bold', flex: 1}]}>
            {partition?.name}
          </Text>
          {<TouchableOpacity onPress={() => {
          }}>
            <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
          </TouchableOpacity>}
        </View>

        {zoneList.map((zone: Zone, index) => (
          <View key={index} style={[$screenPadding, {flex: 1}]}>
            <View style={[$rowCenter, {paddingVertical: spacing.md}]}>

              <View style={{flexDirection: 'row', flex: 1}}>

                <View style={{paddingRight: spacing.md}}>
                  <ZonePicture zone={zone}/>
                </View>

                <View style={{paddingRight: spacing.md, flex: 1}}>
                  <View style={{flex: 1}}>
                    <Text style={$textWhite}>{zone.name}</Text>
                    <Text style={$textSmallWhite}>{zone.id}</Text>
                  </View>
                </View>

                <View style={{justifyContent: 'flex-end'}}>
                  {/*<RedButton title={t('remove')} onPress={() => {}}/>*/}
                  <GreenButton title={t('link')}
                               onPress={() => {
                               }}/>
                </View>

              </View>


            </View>
            <DividerGradient/>
          </View>)
        )}
      </ScrollView>
    </ScreenModal>
  </ScreenX>)
}

const $partitionText: TextStyle = {
  fontSize: normalize(16),
  color: palette.white,
  padding: spacing.xs
};

const $image: ImageStyle = {
  height: responsiveSize(60),
  width: responsiveSize(60),
}
