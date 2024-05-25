import {ScreenModal} from "../../../components/Screen/ScreenModal";
import {ConfirmModal} from "../../../components/Modal/ConfirmModal";
import {Image, ScrollView, Text, TextStyle, TouchableOpacity, View} from "react-native";
import {$borderRadius, $rowCenter, $textBold, $textSmallWhite, $textWhite} from "../../../shared/styles";
import {palette, spacing} from "../../../theme";
import {IconSvg} from "../../../components";
import {IconName, ImagePng} from "../../../assets";
import {IconSize} from "../../../theme/sizing";
import {RedButton} from "../../../components/Buttons/RedButton";
import React, {useEffect, useState} from "react";
import {Picker} from "@react-native-picker/picker";
import {useTranslation} from "react-i18next";
import {SystemParams} from "../../../types/systemParams";
import {useStore} from "../../../store/app.store";
import {useApiService} from "../../../services/api.service";

export enum ShabbatStatusEnum {
    WorksNormally = 'worksNormally',
    DoesNotWorksSaturday = 'doesNotWorksSaturday',
    DoesNotWorkSystemIsDisarm = 'doesNotWorkSystemIsDisarm'
}

export const ShabbatStatusModal = (props) => {

    const params = props.route.params;

    const list = Object.keys(ShabbatStatusEnum);
    const {setIsLoading, selectedHubId} = useStore();
    const {getSysParams} = useApiService();
    const [shabbatStatus, setShabbatStatus] = useState<ShabbatStatusEnum>();
    const {t} = useTranslation();
    const handleOnPressItem = (hubId) => {
    }

    const getShabatStatus = async () => {
        setIsLoading(true);
        const sysParams: SystemParams = await getSysParams(selectedHubId);
        if (sysParams.shabbat?.fullSleepZones?.includes(params?.zoneId)) {
            setShabbatStatus(ShabbatStatusEnum.DoesNotWorksSaturday);
        } else if (sysParams.shabbat?.partialSleepZones?.includes(params?.zoneId)) {
            setShabbatStatus(ShabbatStatusEnum.WorksNormally);
        } else {
            setShabbatStatus(ShabbatStatusEnum.DoesNotWorkSystemIsDisarm);
        }
        setIsLoading(false);
    }

    useEffect(() => {
        if (params?.zoneId) {
            getShabatStatus();
        }
    }, [selectedHubId]);


    const handleShabbat = (value, index) => {
        setShabbatStatus(value);
    }


    return (<ScreenModal>

        <Picker style={$picker} selectedValue={shabbatStatus} onValueChange={handleShabbat}>
            <Picker.Item
                style={shabbatStatus === ShabbatStatusEnum.WorksNormally ? $selectedPicker : $pickerItem}
                label={t(ShabbatStatusEnum.WorksNormally)}
                value={ShabbatStatusEnum.WorksNormally}/>
            <Picker.Item
                style={shabbatStatus === ShabbatStatusEnum.DoesNotWorksSaturday ? $selectedPicker : $pickerItem}
                label={t(ShabbatStatusEnum.DoesNotWorksSaturday)}
                value={ShabbatStatusEnum.DoesNotWorksSaturday}/>
            <Picker.Item
                style={shabbatStatus === ShabbatStatusEnum.DoesNotWorkSystemIsDisarm ? $selectedPicker : $pickerItem}
                label={t(ShabbatStatusEnum.DoesNotWorkSystemIsDisarm)}
                value={ShabbatStatusEnum.DoesNotWorkSystemIsDisarm}/>
        </Picker>
        {/*</ListItem>*/}

        {/*<ScrollView style={{flex: 1}}>*/}
        {/*    {list?.map((item) => (<View key={item} style={[{flex: 1}]}>*/}
        {/*        <View style={[$rowCenter, {paddingVertical: spacing.md}]}>*/}
        {/*            <Text style={$textSmallWhite}>item</Text>*/}
        {/*        </View>*/}
        {/*    </View>))}*/}
        {/*</ScrollView>*/}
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

const $selectedPicker: TextStyle = {
    backgroundColor: palette.black,
    color: palette.white
}

const $pickerItem: TextStyle = {
    backgroundColor: palette.black,
    color: palette.gray3
}