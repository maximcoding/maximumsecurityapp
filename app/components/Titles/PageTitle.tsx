import {Text, View, ViewStyle} from "react-native";
import {$pageTitle} from "../../shared/styles";
import * as React from "react";
import {useTranslation} from "react-i18next";

export type SliderTitleProps = {
  title: any;
  style?: ViewStyle;
}

export const PageTitle = (props: SliderTitleProps) => {

  const {title} = props;

  const {t} = useTranslation();

  return (<>
    <Text
      adjustsFontSizeToFit
      style={[$pageTitle, props.style]}>{t(title)}
    </Text>
  </>)
}
