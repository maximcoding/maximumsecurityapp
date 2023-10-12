import * as React from "react";
import {FC} from "react";
import {useAppStore} from "../../store";
import {useTranslation} from "react-i18next";
import {Image, Text, View, ViewStyle} from "react-native";
import {Button, ButtonType} from "../../components";
import {$headerTitleStyle, $screen} from "../../shared/styles";
import {palette} from "../../theme/themes";
import {LanguagesList} from "../../components/Dropdown/LanguagesList";
import {Screen} from "../../components/Screen";


interface SettingsScreenProps {
}

export const LanguageScreen: FC<SettingsScreenProps> = () => {

  const {uid, logout} = useAppStore();
  const {t} = useTranslation();
  const handleLanguageChange = () => {
  }
  return (<Screen style={$screen}>
    <Text style={$headerTitleStyle}>{t('language')}</Text>
    <LanguagesList/>
    <Button type={ButtonType.input} onPress={() => {}} title={'continue'}/>
  </Screen>)
}


const $imageStyle: ViewStyle = {
  width: 200,
  height: 200,
  paddingTop: 10,
}

const $inputType: ViewStyle = {
  flexDirection: 'row',
  width: '100%',
  backgroundColor: palette.white,
}
