import React from "react"
import {NAVIGATIONS, SCREENS} from "../../index";
import {DevicesNavigatorParamList, DevicesNavigatorProps, navigate} from "../../../navigators";
import {Screen} from "../../../components/Screen";
import {$screenCenter, $screenTitle, $scrollScreen, $subtitleStyle} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Image, Text, TextStyle, View, ViewStyle} from "react-native";
import {RouteProp, useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {ImagePng, ImageSvg} from "../../../assets";
import {normalize} from "@rneui/themed";
import {responsiveSize} from "../../../utils/responsive";
import {palette} from "../../../theme/themes";
import {Button, ScreenX} from "../../../components";
import {spacing} from "../../../theme";


export interface DeviceSuccessParams {
  deviceName?: string;
}

export const DeviceSuccess = ({deviceName}: any) => {

  console.log('deviceName', deviceName);
  const {t} = useTranslation();

  const handleContinue = () => navigate(SCREENS.Devices);
  const handleAddOtherDevice = () => navigate(NAVIGATIONS.AddDeviceStack);

  return (<ScreenX style={$scrollScreen}>
      <View style={$container}>
        <ImageSvg.Photo style={$photo}/>
        <Text style={$success}>{t('success')}</Text>
        {deviceName && <Text style={$successSubtitle}>{deviceName + ' ' + t('hasBeenAdded')}</Text>}
        <Image source={ImagePng.Hub} style={{
          height: responsiveSize(130), width: responsiveSize(130),
          alignSelf: 'center'
        }}/>
        <Button style={$continue} onPress={handleContinue} title={'continue'}/>
        <Button style={$continue} onPress={handleAddOtherDevice} title={'addOtherDevices'}/>
      </View>
    </ScreenX>
  )
}

const $continue: ViewStyle = {
  marginBottom: normalize(20),
}

const $container: ViewStyle = {
  paddingHorizontal: spacing.xl,
  backgroundColor: '#AFAFAF',
  borderRadius: 8
}

const $success: TextStyle = {
  ...$screenTitle,
  color: palette.white,
  fontSize: normalize(40)
}

const $successSubtitle: TextStyle = {
  alignSelf: 'center',
  ...$subtitleStyle,
  color: palette.white,
}

const $photo: ViewStyle = {
  marginTop: -50,
  alignSelf: 'center'
}


