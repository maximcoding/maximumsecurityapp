import {Text} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {$headerTitle} from "../../shared/styles";

export type HeaderTitleProps = {
  title: string;
}

export const HeaderTitle = (props: HeaderTitleProps) => {
  const {title} = props;
  const {t} = useTranslation();
  return <Text adjustsFontSizeToFit style={[$headerTitle, {letterSpacing: 0.2}]}>{t(title)}</Text>
}
