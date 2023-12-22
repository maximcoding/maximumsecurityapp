import {Text, TextStyle, View, ViewStyle} from "react-native";
import PageWrapper, {$slideDesc} from "../PageWrapper";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {ImageSvg} from "../../../assets";

export const EthernetCable = () => {

  const {t} = useTranslation();

  return (<PageWrapper title={'ethernetCable'}>
    <View>
      <ImageSvg.EthernetCable style={$ethernetCable}/>
      <Text style={$desc}>{t('pleaseAddBatteryToDevice')}</Text>
    </View>
  </PageWrapper>)
}

const $ethernetCable: ViewStyle = {
  alignSelf: 'center',
  flexDirection: 'column',
  marginTop: 55,
}

const $desc: TextStyle = {
  ...$slideDesc,
  width: 160,
  top: 55
}

