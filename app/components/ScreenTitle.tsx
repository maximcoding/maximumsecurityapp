import {Text, View} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {$screenTitle} from "../shared/styles";

export type ScreenTitleProps = {
  title: any;
}

export const ScreenTitle = (props: ScreenTitleProps) => {
  const {title} = props;
  const {t} = useTranslation();
  return (<><Text adjustsFontSizeToFit
                  style={$screenTitle}>{t(title)}
  </Text></>)
}
