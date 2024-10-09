import {Text, TextStyle, ViewStyle} from "react-native";
import {useTranslation} from "react-i18next";
import {$listItemTitle, $listItemValue} from "../../shared/styles";
import React from "react";

export interface ItemValueElement {
    title: string;
    oneLine?: boolean;
    style?: TextStyle | TextStyle[];
}

export const ListItemTitle = ({title, style, oneLine}: ItemValueElement) => {

    const {t} = useTranslation();

    return (<Text numberOfLines={oneLine ? 1 : null} style={[$listItemTitle, style]}>{t(title)}</Text>)
}


