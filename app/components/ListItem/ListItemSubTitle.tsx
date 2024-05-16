import {Text, TextStyle} from "react-native";
import {useTranslation} from "react-i18next";
import {$listItemSubtitle, $listItemSubtitleDisabled} from "../../shared/styles";
import React from "react";

export interface ItemSubtitleValueProps {
    title: string;
    disabled?: boolean;
    style?: TextStyle[];
}

export const ListItemSubtitle = ({title, style, disabled}: ItemSubtitleValueProps) => {
    const {t} = useTranslation();
    return <Text
        numberOfLines={1} ellipsizeMode='tail'
        style={[disabled ? $listItemSubtitleDisabled : $listItemSubtitle, style]}>{t(title)}</Text>
}


