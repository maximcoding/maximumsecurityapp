import React from "react"
import {SCREENS} from "../../index";
import {DevicesNavigatorParamList, DevicesNavigatorProps} from "../../../navigators";
import {Screen} from "../../../components/Screen";
import {$screenCenter, $screenTitle, $subtitleStyle} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Image, Text, TextStyle, View, ViewStyle} from "react-native";
import {RouteProp, useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {ImagePng, ImageSvg} from "../../../assets";
import {normalize} from "@rneui/themed";
import {responsiveSize} from "../../../utils/responsive";
import {palette} from "../../../theme/themes";


export interface DeviceSuccessParams {
  deviceName?: string;
}

export const DeviceSuccess = ({deviceName}: any) => {

  console.log('deviceName', deviceName);
  const {t} = useTranslation();
  const {navigate} = useNavigation();

  return (<Screen style={$screenCenter}>
      <View style={$container}>
        <ImageSvg.Photo style={$photo}/>
        <Text style={$success}>{t('success')}</Text>
        {deviceName && <Text style={$successSubtitle}>{deviceName + ' ' + t('hasBeenAdded')}</Text>}
        <Image source={ImagePng.Hub} style={{
          height: responsiveSize(130), width: responsiveSize(130),
          alignSelf: 'center'
        }}/>
      </View>
    </Screen>
  )
}

const $container: ViewStyle = {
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


