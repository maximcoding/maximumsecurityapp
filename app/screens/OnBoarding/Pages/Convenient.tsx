import {Dimensions, Text, TextStyle, View, ViewStyle} from "react-native";
import PageWrapper, {$slideDesc} from "../PageWrapper";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {ImageSvg} from "../../../assets";

export const Convenient = () => {

  const {t} = useTranslation();

  return (<PageWrapper title={'convenient'}>
    <View>
      <ImageSvg.ConvenientLeft style={$nearBoy}/>
      <ImageSvg.Convenient style={$boy}/>
      <Text style={$desc}>{t('clearAndConvenient')}</Text>
    </View>
  </PageWrapper>)
}

const $boy: ViewStyle = {
  zIndex: 1,
  top: 50,
  left: (Dimensions.get('window').width / 2) - 65,
}
const $nearBoy: ViewStyle = {
  position: 'absolute',
  left: -15
}

const $desc: TextStyle = {
  ...$slideDesc,
  top: 55
}
