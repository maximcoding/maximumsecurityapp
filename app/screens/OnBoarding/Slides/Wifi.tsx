import {AppIcon} from "../../../assets";
import {Text, TextStyle, View, ViewStyle} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import SlideWrapper, {$slideDesc} from "../SlideWrapper";

export const Wifi = ({desc}: any) => {

  const {t} = useTranslation();
  return (
    <SlideWrapper title={'wifiConnection'}>
      <View>
        <AppIcon.Wifi style={$wifiImage}/>
        <Text style={$desc}>{t('pleaseCheckYourConnection')}</Text>
      </View>
    </SlideWrapper>
  )
}
const $wifiImage: ViewStyle = {
  alignSelf: 'center',
}

const $desc: TextStyle = {
  ...$slideDesc,
  width: 150,
}

