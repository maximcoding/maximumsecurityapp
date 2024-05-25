import React from "react"
import {NAVIGATIONS, SCREENS} from "../../index";
import {navigate} from "../../../navigators";
import {useTranslation} from "react-i18next";
import {Image, ImageStyle, TextStyle, View, ViewStyle} from "react-native";
import {ImagePng} from "../../../assets";
import {responsiveSize} from "../../../utils/responsive";
import {palette} from "../../../theme";
import {Button} from "../../../components";
import {spacing} from "../../../theme";
import {StackActions, useNavigation} from "@react-navigation/native";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {useHubName} from "../../../hooks/useHubName";


export type HubAddedSuccessProps = {
  hubId?: string;
  hubName?: string;
}

export const AddHubSuccess = (props: HubAddedSuccessProps) => {

  const {hubId, hubName} = props;
  const {t} = useTranslation();
  const navigation = useNavigation();
  const handleContinue = () => {
    navigate(NAVIGATIONS.HubsStack);
    // const pushAction = StackActions.push(NAVIGATIONS.HubsStack);
    // navigation.dispatch(pushAction);
  };
  const handleAddOtherDevices = () => {
    const pushAction = StackActions.push(NAVIGATIONS.AddDeviceStack);
    navigation.dispatch(pushAction);
  }

  return (<ScanScreen title={'success'}
                      subtitle={(hubName || hubId) + ' ' + t('hasBeenAdded')}>

      <View style={$imageContainer}>
        <Image source={ImagePng.HubWhite} style={$image}/>
      </View>
      <View style={$buttons}>
        <Button style={$continue} onPress={handleContinue} title={'continue'}/>
        <Button style={$addDevice}
                textStyle={{color: palette.white}}
                onPress={handleAddOtherDevices} title={'addOtherDevices'}/>
      </View>

    </ScanScreen>
  )
}

const $imageContainer: ViewStyle = {
  flexDirection: 'column',
  alignItems: "center",
  justifyContent: 'center',
  flex: 1,
}
const $image: ImageStyle = {
  height: responsiveSize(110),
  width: responsiveSize(110),
}

const $buttons: ViewStyle = {
  flex: 1,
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



