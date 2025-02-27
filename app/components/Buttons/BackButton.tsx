import {Text, TextStyle, TouchableOpacity, ViewStyle} from "react-native";
import {palette} from "../../theme";
import React from "react";
import {useNavigation} from "@react-navigation/native";
import {useTranslation} from "react-i18next";
import usePreviousScreenName from "../../hooks/usePreviousScreenName";
import {ChevronIcon, ChevronIconDir} from "../Header/ChevronIcon";
import {isRTL} from "../../i18n";
import {IconSize} from "../../theme/sizing.ts";

export type BackButton = {
    title?: string;
    showTitle?: boolean;
    style?: ViewStyle;
    onPress?: () => any;
}

export const BackButton = ({onPress, title, style, showTitle = false, ...props}: BackButton) => {

    const {t} = useTranslation();
    const previousScreenName = usePreviousScreenName();
    const navigation = useNavigation();

    const handleOnPress = () => {
        if (onPress) {
            onPress();
        } else {
            navigation.goBack();
        }
    }

    const renderPreviousScreenTitle = () => (<Text style={{}}>{t(title || previousScreenName)}</Text>);

    return (<TouchableOpacity
        style={style || $backButton}
        onPress={handleOnPress}>
        <ChevronIcon size={IconSize.BackButton} direction={isRTL ? ChevronIconDir.right : ChevronIconDir.left}/>
        {showTitle && renderPreviousScreenTitle()}
    </TouchableOpacity>);
}

export const $backButton: TextStyle = {
    color: palette.gray0,
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
    bottom: 14,
}
