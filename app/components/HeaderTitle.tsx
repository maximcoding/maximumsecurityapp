import {Text, View} from "react-native";
import {$screenTitle} from "../shared/styles";
import * as React from "react";
import {useTranslation} from "react-i18next";

export type ScreenTitleProps = {
  title: any;
}

export const HeaderTitle = (props: ScreenTitleProps) => {
  const {title} = props;
  const {t} = useTranslation();
  return (<><Text style={$screenTitle}>{t(title)}</Text></>)
}
