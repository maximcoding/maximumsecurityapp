import {Text, View, ViewStyle} from "react-native";
import {useTranslation} from "react-i18next";
import {$listItemTitle} from "../shared/styles";
import React from "react";

export interface ItemValueElement {
  title: string;
  style?: ViewStyle;
}

export const ListItemTitle = ({title, style}: ItemValueElement) => {
  const {t} = useTranslation();
  return <Text style={[$listItemTitle, style]}>{t(title)}</Text>;
}


