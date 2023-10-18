import {AppIcon} from "../../../assets";
import {Text, TextStyle, View, ViewStyle} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import SlideWrapper, {$slideDesc} from "../SlideWrapper";

export const Quick = ({desc}: any) => {

  const {t} = useTranslation();
  return (
    <SlideWrapper title={'quick'}>
      <View>
        <AppIcon.Quick style={$girl}/>
        <AppIcon.QuickRight style={$girlPic}/>
        <Text style={$desc}>{t('makeInstant')}</Text>
      </View>
    </SlideWrapper>
  )
}


const $girl: ViewStyle = {
  zIndex: 1,
}

const $girlPic: ViewStyle = {
  position: 'absolute',
  right: 0,
}

const $desc: TextStyle = {
  ...$slideDesc,
  top: -30
}
