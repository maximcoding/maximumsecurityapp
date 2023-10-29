import React from "react"
import {NAVIGATIONS, SCREENS} from "../../index";
import {DevicesNavigatorParamList, DevicesNavigatorProps, navigate} from "../../../navigators";
import {Screen} from "../../../components/Screen";
import {$screenCenter, $screenTitle, $scrollScreen, $subtitleStyle} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Image, ImageStyle, Text, TextStyle, View, ViewStyle} from "react-native";
import {ImagePng, ImageSvg} from "../../../assets";
import {normalize} from "@rneui/themed";
import {responsiveSize} from "../../../utils/responsive";
import {palette} from "../../../theme/themes";
import {Button} from "../../../components";
import {spacing} from "../../../theme";
import {StackActions, useNavigation} from "@react-navigation/native";


export type DeviceSuccessProps = {
  deviceName?: string;
}

export const DeviceSuccess = ({deviceName}: DeviceSuccessProps) => {

  const {t} = useTranslation();
  const navigation = useNavigation();
  const handleContinue = () => {
    navigate(SCREENS.Devices);
  };
  const handleAddOtherDevice = () => {
    const pushAction = StackActions.push(NAVIGATIONS.AddDeviceStack);
    navigation.dispatch(pushAction);
  }

  return (<Screen style={$screen}>
      <View style={$photoContainer}>
        <View style={$container}>
          <ImageSvg.Photo style={$photo}/>
          <Text style={$title}>{t('success')}</Text>

          {deviceName && <Text style={$subtitle}>{deviceName + ' ' + t('hasBeenAdded')}</Text>}
          <View style={$imageContainer}>
            <Image source={ImagePng.Hub} style={$image}/>
          </View>
          <View style={$buttons}>
            <Button style={$continue} onPress={handleContinue} title={'continue'}/>
            <Button style={$addDevice} onPress={handleAddOtherDevice} title={'addOtherDevices'}/>
          </View>
        </View>
      </View>
    </Screen>
  )
}

const $screen: ViewStyle = {
  ...$scrollScreen
}

const $photoContainer: ViewStyle = {
  zIndex: 1,
  flex: 1,
  justifyContent: 'flex-start',
  flexDirection: 'column',
  paddingTop: normalize(60),
}

const $container: ViewStyle = {
  flex: 1,
  paddingHorizontal: spacing.xxl,
  backgroundColor: '#AFAFAF',
  borderRadius: 8,
}

const $photo: ViewStyle = {
  alignSelf: 'center',
  marginTop: normalize(-70)
}

const $imageContainer: ViewStyle = {
  paddingTop: 50,
  alignItems: "center",
}
const $image: ImageStyle = {
  height: responsiveSize(130),
  width: responsiveSize(130),
}

const $buttons: ViewStyle = {
  flex: 1,
  justifyContent: 'flex-end',
}

const $continue: ViewStyle = {
  marginBottom: spacing.md,
}

const $addDevice: ViewStyle = {
  ...$continue,
  backgroundColor: 'transparent',
  borderColor: palette.borderColorDark,
  borderWidth: 2,
}


const $title: TextStyle = {
  ...$screenTitle,
  color: palette.white,
  fontSize: normalize(30),
}


const $subtitle: TextStyle = {
  alignSelf: 'center',
  ...$subtitleStyle,
  color: palette.white,
}



