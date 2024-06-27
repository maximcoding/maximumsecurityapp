import {Text, TextStyle, ViewStyle} from "react-native";
import PageWrapper, {$slideDesc} from "../PageWrapper";
import * as React from "react";
import {useTranslation} from "react-i18next";
import {ImageSvg} from "../../../assets";

export const AddBattery = () => {

    const {t} = useTranslation();

    return (<PageWrapper title={'addBattery'}>
        <ImageSvg.AddBattery style={$addBattery}/>
        <Text style={$desc}>{t('pleaseAddBatteryToDevice')}</Text>
    </PageWrapper>)
}

const $addBattery: ViewStyle = {
    alignSelf: 'center',
    flexDirection: 'column',
    marginTop: 100,
}

const $desc: TextStyle = {
    ...$slideDesc,
    width: 160,
    top: 55
}
