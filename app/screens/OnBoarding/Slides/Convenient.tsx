import {Dimensions, Text, TextStyle, View, ViewStyle} from "react-native";
import {AppIcon} from "../../../assets";
import SlideWrapper, {$slideDesc} from "../SlideWrapper";
import * as React from "react";
import {useTranslation} from "react-i18next";

export const Convenient = () => {

  const {t} = useTranslation();

  return (<SlideWrapper title={'convenient'}>
    <View>
      <AppIcon.ConvenientLeft style={$nearBoy}/>
      <AppIcon.Convenient style={$boy}/>
      <Text style={$convenientDesc}>{t('clearAndConvenient')}</Text>
    </View>
  </SlideWrapper>)
}

const $boy: ViewStyle = {
  zIndex: 1,
  top: 50,
  left: (Dimensions.get('window').width / 2) - 65,
}
const $nearBoy: ViewStyle = {
  position: 'absolute',
  left: 0
}

const $convenientDesc: TextStyle = {
  ...$slideDesc,
  top: 55
}
