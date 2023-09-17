import {Text, TextStyle} from "react-native";
import {palette} from "../theme/themes";
import React from "react";
import {useTranslation} from "react-i18next";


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
  color: palette.danger,
}
