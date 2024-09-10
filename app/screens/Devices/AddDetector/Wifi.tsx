import {Image, ImageStyle, Text, TextStyle, View, ViewStyle} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {ImagePng} from "../../../assets";
import {responsiveSize} from "../../../utils/responsive.ts";
import PageWrapper, {$slideDesc} from "../../OnBoarding/PageWrapper.tsx";

export const Wifi = ({}: any) => {


    const {t} = useTranslation();
    return (
        <PageWrapper title={'wifiConnection'}>
            <View>
                <Image source={ImagePng.WifiLarge} style={$wifiImage}/>
                <Text style={$desc}>{t('pleaseCheckYourConnection')}</Text>
            </View>
        </PageWrapper>
    )
}

const $desc: TextStyle = {
    ...$slideDesc,
    width: 180,
}

const $wifiImage: ImageStyle = {
    alignSelf: 'center',
    height: responsiveSize(100),
    width: responsiveSize(100),
}
