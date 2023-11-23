import {Text, View} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {$headerTitle} from "../../shared/styles";

export type ScreenTitleProps = {
  title: any;
}

export const HeaderTitle = (props: ScreenTitleProps) => {
  const {title} = props;
  const {t} = useTranslation();
  return (<><Text adjustsFontSizeToFit
                  style={$headerTitle}>{t(title)}
  </Text></>)
}
