import {Text} from "react-native";
import {$headerTitleStyle} from "../shared/styles";
import * as React from "react";
import {useTranslation} from "react-i18next";

export type ScreenTitleProps = {
  title: string;
}

export const ScreenTitle = ({title}: ScreenTitleProps) => {
  const {t} = useTranslation();
  return (<Text style={$headerTitleStyle}>{t(title)}</Text>)
}
