import {ScreenModal} from "../../../components/Screen/ScreenModal";
import {Alert, Text, TextStyle, View} from "react-native";
import {
    $borderRadius,
    $flex1,
    $rowCenter,
    $screenPadding, $screenWithPadding,
    $textBold, $textGray,
    $textWhite
} from "../../../shared/styles";
import {palette, spacing} from "../../../theme";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {Shabbat, SystemParams} from "../../../types/systemParams";
import {useStore} from "../../../store/app.store";
import {useApiService} from "../../../services/api.service";
import {Zone} from "../../../types/zone.ts";
import {useShabbatStatus} from "../../../hooks/useShabbatStatus.tsx";
import {goBack} from "../../../navigators";
import {DividerGradient} from "../../../components/DividerGradient.tsx";
import RadioButton from "../../../components/RadioButton/RadioButton.tsx";

export enum ShabbatStatusEnum {
    WorksNormally = 'worksNormally',
    DoesNotWorksSaturday = 'doesNotWorksSaturday',
    DoesNotWorkSystemIsDisarm = 'doesNotWorkSystemIsDisarm'
}

export const ShabbatStatusModal = (props) => {

    const {t} = useTranslation();
    const params = props.route.params;
    const {selectedHubId, updateZone} = useStore();
    const {selectedZone, setSelectedZone, shabbatStatus, getShabbatStatus, setShabbatStatus} = useShabbatStatus();
    const {updatePartialSleepZones, updateFullSleepZones} = useApiService();

    const [shabbat, setShabbat] = useState<Shabbat>();

    useEffect(() => {
        if (params?.zoneId) {
            getShabbatStatus(params?.zoneId);
        }
    }, [params?.zoneId]);

    const handleShabbat = (value) => {
        switch (value) {
            case ShabbatStatusEnum.DoesNotWorksSaturday:
                updatePartialZone();
                updateSleepZone(true);
                updateZone24(true);
                break;
            case ShabbatStatusEnum.WorksNormally:
                updatePartialZone(true);
                updateSleepZone();
                updateZone24(true);
                break;
            case ShabbatStatusEnum.DoesNotWorkSystemIsDisarm:
                updateSleepZone();
                updatePartialZone();
                updateZone24();
                break;
        }
        setShabbatStatus(value);
        setTimeout(() => {
            goBack();
        }, 500);
    }

    const updateZone24 = (enable = false) => {
        const updatedZone = {...selectedZone, '24H': Number(enable)} as Zone;
        setSelectedZone(updatedZone);
        updateZone(selectedHubId, updatedZone);
    }

    const updatePartialZone = (add?: boolean) => {
        const zoneId = params?.zoneId;
        let zones = [];
        if (shabbat?.partialSleepZones?.length) {
            zones = shabbat.partialSleepZones.split(',');
            if (zones.includes(zoneId?.toString())) {
                zones = zones.filter(zone => zone !== zoneId);
            }
        }
        if (add) {
            zones.push(zoneId);
        }
        const partialSleepZones = zones.join(',');
        const updatedShabbat = {...shabbat, partialSleepZones} as Shabbat;
        setShabbat(updatedShabbat);
        try {
            updatePartialSleepZones(selectedHubId, partialSleepZones);
        } catch (e) {
            Alert.alert(e?.message);
        }
    }

    const updateSleepZone = (add?: boolean) => {
        const zoneId = params?.zoneId;
        let zones = [];
        if (shabbat?.fullSleepZones?.length) {
            zones = shabbat.fullSleepZones.split(',');
            if (zones.includes(zoneId?.toString())) {
                zones = zones.filter(zone => zone !== zoneId);
            }
        }
        if (add) {
            zones.push(zoneId);
        }
        const fullSleepZones = zones.join(',');
        const updatedShabbat = {...shabbat, fullSleepZones} as Shabbat;
        setShabbat(updatedShabbat);
        try {
            updateFullSleepZones(selectedHubId, fullSleepZones);
        } catch (e) {
            Alert.alert(e?.message);
        }
    }

    return (<ScreenModal>
        <View style={$screenWithPadding}>
            <View style={{paddingTop: spacing.xl, paddingBottom: spacing.sm}}>
                <Text style={[$textBold, $textWhite]}>{t('shabbatStatus')}</Text>
            </View>
            <DividerGradient/>
            <View style={{paddingTop: spacing.md}}>
                <View style={[$rowCenter]}>
                    <Text style={[shabbatStatus === ShabbatStatusEnum.WorksNormally ? $textWhite : $textGray, $flex1]}>
                        {t(ShabbatStatusEnum.WorksNormally)}</Text>
                    <RadioButton
                        color={shabbatStatus === ShabbatStatusEnum.WorksNormally ? $selectedColor : $notSelectedColor}
                        value={shabbatStatus}
                        status={shabbatStatus === ShabbatStatusEnum.WorksNormally ? 'checked' : 'unchecked'}
                        onPress={() => handleShabbat(ShabbatStatusEnum.WorksNormally)}
                    />
                </View>
            </View>

            <View style={{paddingTop: spacing.md}}>
                <View style={[$rowCenter]}>
                    <Text
                        style={[shabbatStatus === ShabbatStatusEnum.DoesNotWorksSaturday ? $textWhite : $textGray, $flex1]}
                    >{t(ShabbatStatusEnum.DoesNotWorksSaturday)}</Text>
                    <RadioButton
                        color={shabbatStatus === ShabbatStatusEnum.DoesNotWorksSaturday ? $selectedColor : $notSelectedColor}
                        value={shabbatStatus}
                        status={shabbatStatus === ShabbatStatusEnum.DoesNotWorksSaturday ? 'checked' : 'unchecked'}
                        onPress={() => handleShabbat(ShabbatStatusEnum.DoesNotWorksSaturday)}
                    />
                </View>
            </View>

            <View style={{paddingTop: spacing.md}}>
                <View style={[$rowCenter]}>
                    <Text
                        style={[shabbatStatus === ShabbatStatusEnum.DoesNotWorkSystemIsDisarm ? $textWhite : $textGray, $flex1]}
                        numberOfLines={2}>{t(ShabbatStatusEnum.DoesNotWorkSystemIsDisarm)}</Text>
                    <RadioButton
                        color={shabbatStatus === ShabbatStatusEnum.DoesNotWorkSystemIsDisarm ? $selectedColor : $notSelectedColor}
                        value={shabbatStatus}
                        status={shabbatStatus === ShabbatStatusEnum.DoesNotWorkSystemIsDisarm ? 'checked' : 'unchecked'}
                        onPress={() => handleShabbat(ShabbatStatusEnum.DoesNotWorkSystemIsDisarm)}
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
