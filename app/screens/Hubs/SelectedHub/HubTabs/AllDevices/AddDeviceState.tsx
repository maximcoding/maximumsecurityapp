import {Screen} from "../../../../../components/Screen/Screen";
import {$columnCenter, $screenWithPadding} from "../../../../../shared/styles";
import {View, ViewStyle} from "react-native";
import {ImageSvg} from "../../../../../assets";
import AnimatedArrow from "../../../../../components/Animated/AnimatedArrow";
import {AnimatedGlowingShadow} from "../../../../../components/Animated/AnimatedGlowingShadow";
import {Button} from "../../../../../components";
import {palette} from "../../../../../theme";
import React from "react";
import {useTranslation} from "react-i18next";
import {navigate} from "../../../../../navigators";
import {NAVIGATIONS} from "../../../../index";

export const AddDevicesButton = () => {

  const {t} = useTranslation();
  const handleOnPressAddDevices = () => navigate(NAVIGATIONS.AddDeviceStack);

  return (<Button style={{backgroundColor: palette.green}}
                  onPress={handleOnPressAddDevices} title={t('addDevices')}/>)

}
export const AddDeviceState = () => {

  return (<Screen style={[$screenWithPadding]}>
    <View style={[$columnCenter, {flex: 2}]}>
      <ImageSvg.AddDevice/>
    </View>
    <View style={[$columnCenter, {flex: 1}]}>
      <AnimatedArrow style={[$animatedArrow]}/>
    </View>
    <View style={[$columnCenter, {flex: 1}]}>
      <AnimatedGlowingShadow style={$animatedButton}>
        <AddDevicesButton/>
      </AnimatedGlowingShadow>
    </View>
  </Screen>)
}

const $animatedArrow: ViewStyle = {
  position: 'relative',
  display: 'flex',
  left: 0,
  transform: [{rotate: '-90deg'}],
};

const $animatedButton: ViewStyle = {
  width: '100%',
  justifyContent: 'flex-end'
};
