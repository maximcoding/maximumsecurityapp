import {Text, TextStyle, ViewStyle} from "react-native";
import React from "react";
import {useTranslation} from "react-i18next";
import {$listItemTitle, $textSmallWhite, $textWhite} from "../../../../../shared/styles";

export interface LeftLabelProps {
  text: string;
  style?: ViewStyle | ViewStyle[];
}

export const TextLabel = (props: LeftLabelProps) => {
  const {t} = useTranslation();
  const {text, style} = props;
  return <Text numberOfLines={1} style={[$textLabel, style]}>{t(text)}</Text>
}

export const TextLabelBold = (props: LeftLabelProps) => {
  const {t} = useTranslation();
  const {text, style} = props;
  return <Text style={[$textLabelBold, style]}>{t(text)}</Text>
}

const $textLabel: TextStyle = {...$listItemTitle};
const $textLabelBold: TextStyle = {...$listItemTitle, fontWeight: 'bold', letterSpacing: 0.8};
