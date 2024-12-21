import {Text, TextStyle, View, ViewStyle} from "react-native";
import {$pageTitle, $sectionTitle} from "../../shared/styles";
import * as React from "react";
import {useTranslation} from "react-i18next";

export type SectionTitleProps = {
    title: string;
    style?: TextStyle;
}

export const SectionTitle = (props: SectionTitleProps) => {
    const {title} = props;
    const {t} = useTranslation();
    return <Text adjustsFontSizeToFit style={[$sectionTitle, props.style]}>{t(title)}</Text>
}
