import {Button, ScreenX} from "../../../components";
import {StyleSheet, Text, TextInput, View} from "react-native";
import {$screenWithPadding, $textGray, $textWhite} from "../../../shared/styles";
import {RouteProp} from "@react-navigation/native";
import {HubStackScreenList} from "../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {HomeStackParamList} from "../../../navigators/Home/HomeStack";
import React, {useEffect, useState} from "react";
import {Divider} from "../../../components/Divider";
import {SwitchRow} from "./components/shared/SwitchRow";
import {Delay} from "./components/Delay";
import {TextLabelBold} from "./components/shared/TextLabel";
import {$zoneFeaturesInput, $zoneFeaturesRow, $zoneFeaturesRowInside} from "./components/shared/styles";
import {useTranslation} from "react-i18next";
import {HomeStatus} from "./components/HomeStatus";
import {palette, spacing} from "../../../theme";
import {CheckboxText} from "../../../components/CheckboxText";
import {useStore} from "../../../store/app.store";
import {Zone} from "../../../types/zone";
import {CameraImage} from "../../../components/CameraImage";
import {responsiveSize} from "../../../utils/responsive";
import {Loader} from "../../../components/Loader";


export interface ZoneFeaturesPropsParams {
  zoneId: string;
}

interface ZoneFeaturesPropsRoute extends RouteProp<HomeStackParamList, any> {
  params: ZoneFeaturesPropsParams | any
}

export interface ZoneFeaturesProps {
  navigation: NativeStackNavigationProp<HubStackScreenList, any>,
  route: ZoneFeaturesPropsRoute;
}

export const ZoneFeatures = ({route}: ZoneFeaturesProps) => {

  const {zones, selectedHubId, uid} = useStore();
  const {zoneId} = route.params;
  const {t} = useTranslation();
  const [zoneEnable, setZoneEnable] = useState<boolean>(false);
  const [selectedZone, setSelectedZone] = useState<Zone>();
  const [downloadUrl, setDownloadUrl] = useState('');

  useEffect(() => {
    if (!selectedHubId || !selectedZone) {
      return;
    }
    setDownloadUrl(`images/devices/${selectedHubId}/${selectedZone.name}`);
  }, [selectedHubId, selectedZone]);


  useEffect(() => {
    const zone = zones.find(zone => zone.id === zoneId);
    if (zone) {
      setSelectedZone(zone);
    }
  }, [zoneId, zones]);


  if (!selectedZone) {
    return <Loader/>
  }

  return (
    <ScreenX style={{}} preset={'auto'} safeAreaEdges={["top", "bottom"]}>
      <View>
        <CameraImage
          style={{
            width: responsiveSize(200),
            height: responsiveSize(70),
            borderRadius: 0,
          }}
          placeholderStyle={{
            width: '100%',
            borderRadius: 0,
            height: responsiveSize(100),
          }}
          showCamera={true}
          downloadUrl={downloadUrl}
        />

        {/*<View style={[$zoneFeaturesRow, {position: 'absolute', bottom: 0, left: 10}]}>*/}
        {/*  <TextLabelBold text={selectedZone?.name}/>*/}
        {/*  <ImageSvg.Tag/>*/}
        {/*</View>*/}
      </View>

      <View style={styles.container}>
        <SwitchRow labelText={'zoneEnable'}
                   showExclamation={true}
                   isEnabled={!selectedZone.userDisabled}
                   onValueChange={(value) => setZoneEnable(value)}/>
        <Divider/>

        <Delay/>
        <Divider/>

        <SwitchRow labelText={'24HoursZone'}
                   showExclamation={true}
                   isEnabled={zoneEnable}
                   onValueChange={(value) => setZoneEnable(value)}/>
        <Divider/>

        <HomeStatus onAdd={() => {
        }}/>
        <Divider/>

        <SwitchRow labelText={'byPassEnabled'}
                   showExclamation={true}
                   isEnabled={zoneEnable}
                   onValueChange={(value) => setZoneEnable(value)}/>
        <Divider/>

        <SwitchRow labelText={'byPassShabbat'}
                   showExclamation={true}
                   isEnabled={zoneEnable}
                   onValueChange={(value) => setZoneEnable(value)}/>
        <Divider/>

        <View style={$zoneFeaturesRow}>
          <TextLabelBold text={'autoBypass'}/>
          <Text style={[$textWhite, {fontWeight: 'bold'}]}>: </Text>
          <Text style={[$textGray]}>{t('cycles')}</Text>
        </View>
        <Divider/>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <View style={{flex: 1}}>
            <TextInput
              value={''}
              style={[$zoneFeaturesInput, {width: 55}]}
              placeholder={'1-10'}
              placeholderTextColor={palette.gray0}
              keyboardType={'numeric'}
              maxLength={2}
              onChange={() => {
              }}/>
          </View>

          <SwitchRow labelText={''}
                     showExclamation={false}
                     isEnabled={zoneEnable}
                     onValueChange={(value) => setZoneEnable(value)}/>
        </View>
        <Divider/>

        <View style={$zoneFeaturesRow}>
          <TextLabelBold text={'testZone'}/>
          <Text style={[$textWhite, {fontWeight: 'bold'}]}>: </Text>
          <Text style={[$textGray]}>{t('days')}</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <View style={{flex: 1}}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <CheckboxText
                style={{paddingTop: spacing.xs, paddingRight: spacing.xxs}}
                title={''}
                onPress={() => {
                }} checked={false}/>
              <TextInput
                value={''}
                style={[$zoneFeaturesInput, {width: 55}]}
                placeholder={'1-10'}
                placeholderTextColor={palette.gray0}
                keyboardType={'numeric'}
                maxLength={2}
                onChange={() => {
                }}/>
            </View>
          </View>

          <SwitchRow labelText={''}
                     showExclamation={false}
                     isEnabled={zoneEnable}
                     onValueChange={(value) => setZoneEnable(value)}/>
        </View>
        <Divider/>
      </View>

    </ScreenX>)
}

const styles = StyleSheet.create({
  container: {
    ...$screenWithPadding,
    flex: 1,
  }
})
