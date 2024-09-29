import {Text, TextStyle} from "react-native";
import {fontSize, palette} from "../../theme";
import React from "react";
import {useTranslation} from "react-i18next";
import {$textSmall} from "../../shared/styles.ts";


export interface InputErrorProps {
  text: string;
}

export const InputError = ({text}: InputErrorProps) => {
  const {t} = useTranslation()
  if (!text) {
    return <></>;
  }
  return (<Text style={$text}>{t(text)}</Text>)
}

const $text: TextStyle = {
  fontSize: fontSize.tiny,
  color: palette.orange,
}
