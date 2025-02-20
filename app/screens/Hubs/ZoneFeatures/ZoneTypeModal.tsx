import {ScreenModal} from "../../../components/Screen/ScreenModal";
import {Text, TextStyle, View} from "react-native";
import {
    $borderRadius,
    $flex1,
    $rowCenter,
    $screenWithPadding,
    $textBold, $textGray,
    $textWhite
} from "../../../shared/styles";
import {palette, spacing} from "../../../theme";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {DividerGradient} from "../../../components/DividerGradient.tsx";
import {useStore} from "../../../store/app.store.ts";
import {Zone} from "../../../types/zone.ts";
import RadioButton from "../../../components/RadioButton/RadioButton.tsx";

export enum ZoneTypeEnum {
    Instant = 'Instant',
    TwentyFourHours = 'TwentyFourHours',
    Delay = 'Delay'
}

export const ZoneTypeModal = (props) => {

    const {t} = useTranslation();
    const {zoneId} = props.route.params;
    const {updateZone, selectedHubId, uid, zones, isLoading, setIsLoading} = useStore();
    const [selectedZone, setSelectedZone] = useState<Zone>();
    const [is24Selected, setIs24Selected] = useState(selectedZone ? !!selectedZone['24H'] : false);
    const [isDelaySelected, setIsDelaySelected] = useState(selectedZone?.counterEventNum > 0);
    const [isInstantSelected, setIsInstantSelected] = useState(selectedZone?.counterEventNum === 0);
    const updateZoneDelay = async (newValue: boolean) => {
        setIsLoading(true);
        const updatedZone = {...selectedZone, counterEventNum: Number(newValue)};
        setSelectedZone(updatedZone);
        setIsDelaySelected(selectedZone?.counterEventNum > 0);
        setIsInstantSelected(selectedZone?.counterEventNum === 0);
        updateZone(selectedHubId, updatedZone, () => setIsLoading(false));
    }

    const updateZone24 = (newValue: number) => {
        setIsLoading(true);
        const updatedZone: Zone = {...selectedZone, '24H': newValue}
        setSelectedZone(updatedZone);
        setIsInstantSelected(!!updatedZone["24H"]);
        updateZone(selectedHubId, updatedZone, () => setIsLoading(false));
    }

    useEffect(() => {
        if (zones?.length && zoneId) {
            const foundZone = zones.find(zone => zone.id === zoneId);
            setSelectedZone(foundZone);
        }
    }, [zoneId, zones]);

    useEffect(() => {
        if (selectedZone) {
            setIs24Selected(!!selectedZone['24H']);
            setIsDelaySelected(selectedZone?.counterEventNum > 0);
            setIsInstantSelected(selectedZone?.counterEventNum === 0);
        }
    }, [selectedZone]);

    return (<ScreenModal>

        <View style={$screenWithPadding}>
            <View style={{paddingTop: spacing.xl, paddingBottom: spacing.sm}}>
                <Text style={[$textBold, $textWhite]}>{t('zoneType')}</Text>
            </View>
            <DividerGradient/>
            <View style={{paddingTop: spacing.md}}>
                <View style={[$rowCenter]}>
                    <Text style={[isInstantSelected ? $textWhite : $textGray, $flex1]}>
                        {t(ZoneTypeEnum.Instant)}</Text>
                    <RadioButton
                        color={isInstantSelected ? $selectedColor : $notSelectedColor}
                        value={isInstantSelected ? 'true' : null}
                        status={isInstantSelected ? 'checked' : 'unchecked'}
                        onPress={() => updateZoneDelay(false)}
                    />
                </View>
            </View>

            <View style={{paddingTop: spacing.md}}>
                <View style={[$rowCenter]}>
                    <Text style={[is24Selected ? $textWhite : $textGray, $flex1]}>
                        {t(ZoneTypeEnum.TwentyFourHours)}</Text>
                    <RadioButton
                        color={is24Selected ? $selectedColor : $notSelectedColor}
                        value={is24Selected ? 'true' : null}
                        status={is24Selected ? 'checked' : 'unchecked'}
                        onPress={() => updateZone24(Number(!is24Selected))}
                    />
                </View>
            </View>

            <View style={{paddingTop: spacing.md}}>
                <View style={[$rowCenter]}>
                    <Text style={[isDelaySelected ? $textWhite : $textGray, $flex1]}>
                        {t(ZoneTypeEnum.Delay)}</Text>
                    <RadioButton
                        color={isDelaySelected ? $selectedColor : $notSelectedColor}
                        value={isDelaySelected ? 'true' : null}
                        status={isDelaySelected ? 'checked' : 'unchecked'}
                        onPress={() => updateZoneDelay(true)}
                    />
                </View>
            </View>
        </View>
    </ScreenModal>)
}

const $picker: TextStyle = {
    paddingHorizontal: 0,
    marginHorizontal: 0,
    marginVertical: 0,
    paddingVertical: 0,
    maxHeight: 54,
    width: 150,
    borderRadius: $borderRadius
};


const $selectedColor = '#197ab6';
const $notSelectedColor = palette.gray3;
