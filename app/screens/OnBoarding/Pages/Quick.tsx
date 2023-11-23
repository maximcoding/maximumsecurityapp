import {Text, TextStyle, View, ViewStyle} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import PageWrapper, {$slideDesc} from "../PageWrapper";
import {ImageSvg} from "../../../assets";
import {BackButton} from "../../../components/Buttons/BackButton";
import {handlePageBack} from "../OnBoarding";
import {PageTitle} from "../../../components/Titles/PageTitle";
import Header from "../../../components/Header/Header";

export const Quick = () => {

  const {t} = useTranslation();
  return (
    <PageWrapper>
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
