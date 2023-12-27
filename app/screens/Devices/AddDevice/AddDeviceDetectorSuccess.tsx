import React from "react"
import {NAVIGATIONS, SCREENS} from "../../index";
import {navigate} from "../../../navigators";
import {$headerTitle, $subtitleStyle, $textSmallWhite} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Image, ImageStyle, Text, TextStyle, View, ViewStyle} from "react-native";
import {DevicePng} from "../../../assets";
import {normalize} from "@rneui/themed";
import {responsiveSize} from "../../../utils/responsive";
import {fontSize, palette, spacing} from "../../../theme";
import {Button} from "../../../components";
import {StackActions, useNavigation} from "@react-navigation/native";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {Detector} from "../../../types/detectors";
import {useStore} from "../../../store";
import {decimalTypeToHex} from "../../../utils/DetectorUtils";

export type AddDeviceDetectorSuccessProps = {
  detector?: Detector;
  onContinue: () => any;
}

export const AddDeviceDetectorSuccess = (props: AddDeviceDetectorSuccessProps) => {

  const {selectedHubId, loadZones} = useStore();

  const {t} = useTranslation();
  const navigation = useNavigation();

  const handleMoreProducts = () => {
    const pushAction = StackActions.push(NAVIGATIONS.AddDeviceStack);
    navigation.dispatch(pushAction);
  }

  const handleDone = () => {
    const {onContinue} = props;
    loadZones();
    onContinue && onContinue();
  }

  const handleZonePress = () => {
  }

  const handlePartitionPress = () => {
  }

  const subTitle = t('theDeviceHasBeenAddedTo') + ' ' + selectedHubId;

  return (<ScanScreen title={'success'}
                      subtitle={subTitle}>

      <View style={$imageContainer}>
        {props.detector && <Image source={DevicePng[decimalTypeToHex(props.detector.type)]} style={$image}/>}
      </View>

      <Text style={$name}>{t('name')}</Text>

      <View style={$grid}>
        <View style={$row}>
          <Text style={$label}>{t('zoneNumber')}</Text>
          <Button onPress={handleZonePress} style={$whiteButton} textStyle={$buttonTitle} title={'Zone 1'}/>
        </View>
        <View style={$row}>
          <Text style={$label}>{t('partition')}</Text>
          <Button onPress={handlePartitionPress} style={$greenButton} textStyle={$buttonTitle} title={'Partition 1'}/>
        </View>
      </View>

      <View style={$buttons}>
        <Button style={$continue} onPress={handleMoreProducts} title={'moreProducts'}/>
        <Button style={$addDevice} textStyle={$done} onPress={handleDone} title={'done'}/>
      </View>

    </ScanScreen>
  )
}

const $name: ViewStyle[] = [$textSmallWhite, {
  borderBottomWidth: 1,
  borderBottomColor: palette.white,
  paddingVertical: spacing.xxxs,
}];
const $grid = {paddingVertical: spacing.lg};
const $label = [$textSmallWhite, {marginVertical: spacing.xs, flex: 1}]
const $row: ViewStyle = {flexDirection: "row", paddingVertical: spacing.xs};
const $buttonTitle: TextStyle = {fontSize: fontSize.normal, fontWeight: '400'};
const $whiteButton: ViewStyle = {width: 90, height: 40, backgroundColor: palette.white};
const $greenButton: ViewStyle = {width: 90, height: 40, backgroundColor: palette.green};
const $imageContainer: ViewStyle = {
  flexDirection: 'column',
  alignItems: "center",
  justifyContent: 'center',
  flex: 1,
  maxHeight: 150
}
const $done = {color: palette.white};
const $image: ImageStyle = {
  height: responsiveSize(100),
  width: responsiveSize(100),
}

const $buttons: ViewStyle = {
  justifyContent: 'flex-end',
}

const $continue: ViewStyle = {
  marginBottom: spacing.md,
}

const $addDevice: TextStyle = {
  ...$continue,
  backgroundColor: 'transparent',
  borderColor: palette.white,
  borderWidth: 1,
}


const $successTitle: TextStyle = {
  ...$headerTitle,
  color: palette.white,
  fontSize: normalize(30),
}


const $successSubtitle: TextStyle = {
  alignSelf: 'center',
  ...$subtitleStyle,
  color: palette.white,
}



