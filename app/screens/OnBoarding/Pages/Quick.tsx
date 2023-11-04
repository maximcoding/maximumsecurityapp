import {Text, TextStyle, View, ViewStyle} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import PageWrapper, {$slideDesc} from "../PageWrapper";
import {ImageSvg} from "../../../assets";

export const Quick = ({desc}: any) => {

  const {t} = useTranslation();
  return (
    <PageWrapper title={'quick'}>
      <View>
        <ImageSvg.QuickRight style={$girlPic}/>
        <ImageSvg.Quick style={$girl}/>
        <Text style={$desc}>{t('makeInstant')}</Text>
      </View>
    </PageWrapper>
  )
}


const $girl: ViewStyle = {
  zIndex: 1,
}

const $girlPic: ViewStyle = {
  position: 'absolute',
  right: -15,
}

const $desc: TextStyle = {
  ...$slideDesc,
  top: -30
}
