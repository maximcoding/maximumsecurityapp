import React, {useEffect} from "react"
import {NAVIGATIONS, SCREENS} from "../../../index";
import {navigate} from "../../../../navigators";
import {Screen} from "../../../../components/Screen/Screen";
import {$headerTitle, $scrollScreen, $subtitleStyle} from "../../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Image, ImageStyle, Text, TextStyle, View, ViewStyle} from "react-native";
import {ImagePng, ImageSvg} from "../../../../assets";
import {normalize} from "@rneui/themed";
import {responsiveSize} from "../../../../utils/responsive";
import {palette} from "../../../../theme";
import {Button} from "../../../../components";
import {spacing} from "../../../../theme";
import {StackActions, useNavigation} from "@react-navigation/native";
import {Avatar} from "../../../../components/Avatar/Avatar";


export type HubAddedSuccessProps = {
  addedHubName?: string;
}

export const AddHubSuccess = (props: HubAddedSuccessProps) => {

  const {addedHubName} = props;
  const {t} = useTranslation();
  const navigation = useNavigation();
  const handleContinue = () => {
    navigate(SCREENS.SelectedHub);
  };
  const handleAddOtherDevice = () => {
    const pushAction = StackActions.push(NAVIGATIONS.AddDeviceStack);
    navigation.dispatch(pushAction);
  }

  return (<Screen style={$screen}>
      <View style={$photoContainer}>
        <View style={$container}>
          <Avatar style={$photo} hideCircle={true}/>
          <Text style={$title}>{t('success')}</Text>
          {addedHubName && <Text style={$subtitle}>{addedHubName + ' ' + t('hasBeenAdded')}</Text>}
          <View style={$imageContainer}>
            <Image source={ImagePng.HubWhite} style={$image}/>
          </View>
          <View style={$buttons}>
            <Button style={$continue} onPress={handleContinue} title={'continue'}/>
            <Button style={$addDevice}
                    textStyle={{color: palette.white}}
                    onPress={handleAddOtherDevice} title={'addOtherDevices'}/>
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
}

const $container: ViewStyle = {
  flex: 1,
  paddingHorizontal: spacing.lg,
  backgroundColor: '#404447',
  borderRadius: 8
}

const $photo: ViewStyle = {
  marginVertical: spacing.sm,
  // transform: [{translateX: 0}, {translateY: -40}],
  alignSelf: 'center',
  height: 72,
  width: 72
}

const $imageContainer: ViewStyle = {
  // paddingTop: 50,
  flexDirection: 'column',
  alignItems: "center",
  justifyContent: 'center',
  flex: 1,
}
const $image: ImageStyle = {
  height: responsiveSize(130),
  width: responsiveSize(130),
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


const $title: TextStyle = {
  ...$headerTitle,
  color: palette.white,
  fontSize: normalize(30),
}


const $subtitle: TextStyle = {
  alignSelf: 'center',
  ...$subtitleStyle,
  color: palette.white,
}



