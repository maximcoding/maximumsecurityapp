import {Text, TextStyle, View, ViewStyle} from "react-native";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {ImageSvg} from "../../../assets";
import PageWrapper, {$slideDesc} from "../../OnBoarding/PageWrapper.tsx";

export const EthernetCable = () => {

    const {t} = useTranslation();

    return (<PageWrapper title={'ethernetCable'}>
        <View>
            <ImageSvg.EthernetCable style={$ethernetCable}/>
            <Text style={$desc}>{t('pleaseAddBatteryToDevice')}</Text>
        </View>
    </PageWrapper>)
}

const $ethernetCable: ViewStyle = {
    alignSelf: 'center',
    flexDirection: 'column',
    marginTop: 55,
}

const $desc: TextStyle = {
    ...$slideDesc,
    width: 190,
    top: 55
}

