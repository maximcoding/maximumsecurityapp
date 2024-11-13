import {Alert, Dimensions, Share, StyleSheet, Text, View, ViewStyle} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {$headerHeight, $headerTitle, $textSmallGray} from "../../shared/styles";
import {useStore} from "../../store/app.store";
import {fontSize, palette, spacing} from "../../theme";
import {ListItemTitle} from "../ListItem/ListItemTitle.tsx";
import {responsiveSize} from "../../utils/responsive.ts";

export type HeaderTitleProps = {
    title: string;
    style?: ViewStyle,
    breadcrumbs?: string[];
}

export const HeaderTitle = (props: HeaderTitleProps) => {

    const {title, breadcrumbs} = props;
    const {t} = useTranslation();

    return <View style={{
        alignContent: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        ...props.style
    }}>
        <Text adjustsFontSizeToFit style={[$headerTitle, {
            letterSpacing: 0.2,
        }]}>{t(title)}</Text>

        {breadcrumbs?.length &&
            <Text
                adjustsFontSizeToFit
                style={{
                    flexDirection: 'row',
                    maxWidth: responsiveSize(130),
                    fontSize: fontSize.small,
                    color: palette.white,
                }}>
                {breadcrumbs?.map((text, index) => text + (index < breadcrumbs.length-1 ? ' | ' : ''))}
            </Text>}
    </View>
}

