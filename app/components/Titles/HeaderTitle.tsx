import {SafeAreaView, Text, View} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {$headerHeight, $headerTitle} from "../../shared/styles";
import {spacing} from "../../theme";

export type HeaderTitleProps = {
    title: string;
}

export const HeaderTitle = (props: HeaderTitleProps) => {
    const {title} = props;
    const {t} = useTranslation();
    return <SafeAreaView style={{
        height: $headerHeight,
        justifyContent: 'center'
    }}>
        <Text adjustsFontSizeToFit style={[$headerTitle, {letterSpacing: 0.2}]}>{t(title)}</Text>
    </SafeAreaView>
}
