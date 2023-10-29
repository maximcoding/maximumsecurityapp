import {Text, TextStyle, View, ViewStyle} from "react-native";
import PageWrapper, {$slideDesc} from "../PageWrapper";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {spacing} from "../../../theme";
import {ImageSvg} from "../../../assets";

export const Realtime = () => {

  const {t} = useTranslation();

  return (<PageWrapper title={'realTime'}>
    <View>
      <ImageSvg.RealTimeTop style={$realTimeMsg}/>
      <ImageSvg.RealTime style={$realTimeMan}/>
      <Text style={$desc}>{t('systemWideMonitoring')}</Text>
    </View>
  </PageWrapper>)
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
  maxWidth: 200,
}
