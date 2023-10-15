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
        <Text style={$quickDesc}>{desc}</Text>
        <Quick desc={t('makeInstant')}/>
      </View>
    </SlideWrapper>
  )
}

const $quickDesc: TextStyle = {
  ...$slideDesc,
  top: -30
}

const $girl: ViewStyle = {
  zIndex: 1,
}

const $girlPic: ViewStyle = {
  position: 'absolute',
  right: 0,
}
