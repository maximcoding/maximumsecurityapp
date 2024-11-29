import {Dimensions, Text, TextStyle, View} from "react-native";
import {ImageSvg} from "../../assets";
import {palette, spacing} from "../../theme";
import LinearGradient from "react-native-linear-gradient";
import React from "react";
import {Screen} from "./Screen";
import {$modalPadding, $screenPadding} from "../../shared/styles";

type ScreenModalProps = {
    children: any;
    style?: TextStyle;
};

export const ScreenModal = ({children, style}: ScreenModalProps) => {

    return (<LinearGradient colors={['rgba(154,40,40,0)', 'rgba(255, 255, 255, 1)']} style={{flex: 1}}>

        <View style={{marginTop: 30}}>
            <ImageSvg.ModalButton style={{alignSelf: 'center', marginTop: -spacing.sm}}/></View>
        <View style={{
            backgroundColor: palette.black,
            borderTopEndRadius: 30,
            borderTopStartRadius: 30,
            ...style,
            flex: 1,
            // height: 586,
            ...$modalPadding,
        }}>
            {children}
        </View>
    </LinearGradient>)
}
