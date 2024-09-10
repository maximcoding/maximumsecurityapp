import {
    $borderRadius,
    $rowCenter,
    $screenPadding,
    $text,
    $textBold,
    $textSmall,
    $textWhite
} from "../../shared/styles.ts";
import {Image, ImageStyle, Text, TextStyle, TouchableOpacity, View} from "react-native";
import {ImagePng} from "../../assets";
import {palette, spacing} from "../../theme";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {Picker} from "@react-native-picker/picker";
import React, {FC, useRef, useState} from "react";
import {useStore} from "../../store/app.store.ts";
import {responsiveSize} from "../../utils/responsive.ts";
import {useTranslation} from "react-i18next";

const HubSelection: FC<any> = () => {

    const {t} = useTranslation();
    const {uid, selectedHubId, getCachedImage, addToCacheImage, selectedHubName, hubs, selectHub} = useStore();
    const [isArmed, setIsArmed] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const handleOnPressHub = (hubId) => {
        // selectHub(hubId);
        // navigation.goBack();
    }

    const handleHubChange = (hubId) => {
        setIsLoading(true);
        selectHub(hubId);
        setTimeout(() => {
            setIsLoading(false);
        }, 100)
    }

    return (<TouchableOpacity
        onPress={() => handleOnPressHub(selectedHubName)}
        style={{...$screenPadding, flexDirection: 'row', alignSelf: 'center'}}>
        <Image source={isArmed ? ImagePng.ArmedHub : ImagePng.DisarmedHub} style={$image}/>
        <View style={{}}>
            <View style={$rowCenter}>
                <View style={{paddingHorizontal: spacing.md}}>
                    <Text style={[$textWhite, $textBold]}>
                        {selectedHubName}
                    </Text>
                </View>
                <ChevronIcon direction={ChevronIconDir.down} size={IconSize.BackButton}/>
            </View>
            <Text style={[$rowCenter, $textSmall, {
                paddingHorizontal: spacing.md,
                color: isArmed ? palette.orange : palette.green,
            }]}>
                {isArmed ? t('armed') : t('disarmed')}
            </Text>
        </View>
        <Picker
            ref={pickerRef}
            style={$picker} selectedValue={selectedHubId}
            onValueChange={(itemValue) => handleHubChange(itemValue)}>
            {hubs.map((hub, index) => (
                <Picker.Item style={hub.id === selectedHubId ? $selectedPicker : $pickerItem}
                             key={hub.id}
                             label={hub.name} value={hub.id}/>
            ))}
        </Picker>
    </TouchableOpacity>)
}

export default HubSelection;

const pickerRef = useRef();


const $picker: TextStyle = {
    paddingHorizontal: 0,
    marginHorizontal: 0,
    marginVertical: 0,
    paddingVertical: 0,
    maxHeight: 54,
    opacity: 0,
    backgroundColor: 'red',
    color: palette.white,
    borderRadius: $borderRadius
};


const $selectedPicker: TextStyle = {
    ...$text,
    color: palette.white
}

const $pickerItem: TextStyle = {
    ...$text,
    color: palette.gray2
}


const $image: ImageStyle = {
    height: responsiveSize(30),
    width: responsiveSize(30),
}

