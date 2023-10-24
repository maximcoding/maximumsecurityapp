import {Text, TextStyle, View, ViewStyle} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import PageWrapper, {$slideDesc} from "../PageWrapper";
import {ImageSvg} from "../../../assets";

export const Wifi = ({}: any) => {


  const {t} = useTranslation();
  return (
    <PageWrapper title={'wifiConnection'}>
      <View>
        <ImageSvg.Wifi style={$wifiImage}/>
        <Text style={$desc}>{t('pleaseCheckYourConnection')}</Text>
      </View>
    </PageWrapper>
  )
}
const $wifiImage: ViewStyle = {
  alignSelf: 'center',
}

const $desc: TextStyle = {
  ...$slideDesc,
  width: 150,
}

