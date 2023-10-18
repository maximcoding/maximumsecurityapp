import {Text, TextStyle, View, ViewStyle} from "react-native";
import {AppIcon} from "../../../assets";
import SlideWrapper, {$slideDesc} from "../SlideWrapper";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {spacing} from "../../../theme";

export const Realtime = () => {

  const {t} = useTranslation();

  return (<SlideWrapper title={'realTime'}>
    <View>
      <AppIcon.RealTimeTop style={$realTimeMsg}/>
      <AppIcon.RealTime style={$realTimeMan}/>
      <Text style={$desc}>{t('systemWideMonitoring')}</Text>
    </View>
  </SlideWrapper>)
}


const $realTimeMan: ViewStyle = {
  zIndex: 1,
  left: 35
}

const $realTimeMsg: ViewStyle = {
  zIndex: 1,
  alignSelf: 'center'
}

const $desc: TextStyle = {
  ...$slideDesc,
  top: spacing.md,
}
