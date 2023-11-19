import {Text, TextStyle} from "react-native";
import React from "react";
import {useTranslation} from "react-i18next";
import {spacing} from "../../theme";
import {palette} from "../../theme";

export interface InputLabelProps {
  text: string;
  color?: string;
}

export const InputLabel = ({text, color}: InputLabelProps) => {
  const {t} = useTranslation();
  return <Text style={{...$label, color: color || palette.green}}>{t(text)}</Text>
}

const $label: TextStyle = {
  paddingLeft: spacing.xs,
  paddingRight: spacing.xxs,
  color: palette.green,
}
