import {Text, TextStyle, View, ViewStyle} from "react-native";
import {$pageTitle} from "../../shared/styles";
import * as React from "react";
import {useTranslation} from "react-i18next";

export type PageTitleProps = {
  title: string;
  style?: TextStyle;
}

export const PageTitle = (props: PageTitleProps) => {
  const {title} = props;
  const {t} = useTranslation();
  return <Text adjustsFontSizeToFit style={[$pageTitle, props.style]}>{t(title)}</Text>
}
