import {Text, TextStyle, ViewStyle} from "react-native";
import {useTranslation} from "react-i18next";
import {$listItemTitle} from "../../shared/styles";
import React from "react";

export interface ItemValueElement {
  title: string;
  style?: TextStyle | TextStyle[];
}

export const ListItemTitle = ({title, style}: ItemValueElement) => {

  const {t} = useTranslation();

  return <Text style={[$listItemTitle, style]}>{t(title)}</Text>;
}


