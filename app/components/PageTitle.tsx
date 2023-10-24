import {Text, View} from "react-native";
import {$pageTitle} from "../shared/styles";
import * as React from "react";
import {useTranslation} from "react-i18next";

export type SliderTitleProps = {
  title: any;
}

export const PageTitle = (props: SliderTitleProps) => {
  const {title} = props;
  const {t} = useTranslation();
  return (<><Text
    adjustsFontSizeToFit
    style={$pageTitle}>{t(title)}</Text></>)
}
