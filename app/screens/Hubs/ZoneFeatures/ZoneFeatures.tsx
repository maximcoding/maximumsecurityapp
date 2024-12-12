import {$transparentButtonStyle, Button, IconSvg, ScreenX} from "../../../components";
import {StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native";
import {
    $borderRadius,
    $flex1,
    $listItem,
    $row,
    $screenPadding,
    $screenWithPadding,
    $textSemiBold,
    $textSmall,
    $textWhite
} from "../../../shared/styles";
import {RouteProp} from "@react-navigation/native";
import {HubStackScreenList, navigate} from "../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {HomeStackParamList} from "../../../navigators/Home/HomeStack";
import React, {useEffect, useState} from "react";
import {SwitchRow} from "./components/shared/SwitchRow";
import {ZoneDelay} from "./components/ZoneDelay";
import {TextLabelBold} from "./components/shared/TextLabel";
import {$zoneFeaturesInput, $zoneFeaturesRow} from "./components/shared/styles";
import {useTranslation} from "react-i18next";
import {palette, spacing, typography} from "../../../theme";
import {useStore} from "../../../store/app.store";
import {Zone} from "../../../types/zone";
import {CameraImage} from "../../../components/CameraImage";
import {responsiveSize} from "../../../utils/responsive";
import {Loader} from "../../../components/Loader";
import {useApiService} from "../../../services/api.service";
import {IconName, ImageSvg} from "../../../assets";
import {ListItem} from "@rneui/base";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {ListItemValue} from "../../../components/ListItem/ListItemValue";

import {ScrollView} from 'react-native-gesture-handler';
import {useShabbatStatus} from "../../../hooks/useShabbatStatus.tsx";
import {ChevronIcon, ChevronIconDir} from "../../../components/Header/ChevronIcon.tsx";
import {SectionTitle} from "../../../components/Titles/SectionTitle.tsx";
import {IconSize} from "../../../theme/sizing.ts";
import {DividerGradient} from "../../../components/DividerGradient.tsx";
import {SCREENS} from "../../index.ts";
import {decimalTypeToHex, getDetectorName} from "../../../utils/detector-utils.ts";
import {DetectorFeatureEnum, detectorSupportsFeature} from "./detector.features.ts";
import {detectorLedON} from "../../../services/commands.ts";

export interface ZoneFeaturesPropsParams {
    zoneId: string;
}

interface ZoneFeaturesPropsRoute extends RouteProp<HomeStackParamList, any> {
    params: ZoneFeaturesPropsParams | any
}

export interface ZoneFeaturesProps {
    navigation: NativeStackNavigationProp<HubStackScreenList, any>,
    route: ZoneFeaturesPropsRoute;
}


export const ZoneFeatures = ({navigation, route}: ZoneFeaturesProps) => {

    const {zoneId} = route.params;
    const {selectedHubId, zones, setIsLoading} = useStore();
    const {updateZone} = useApiService();
    const {selectedZone, setSelectedZone, shabbatStatus, setZoneId, setShabbatStatus} = useShabbatStatus();
    const {t} = useTranslation();
    const [downloadUrl, setDownloadUrl] = useState('');
    const [expanded, setExpanded] = useState(true);

    const [firmwareVersion, setFirmwareVersion] = useState('v.1.1.5.2');
    const [deviceID, setDeviceID] = useState('106EAD23');
    const [microwaveSensitivity, setMicrowaveSensitivity] = useState();
    const [microwavePulse, setMicrowavePulse] = useState();
    const [antimaskSensitivity, setAntimaskSensitivity] = useState();
    const [antimaskClass, setAntimaskClass] = useState();
    const [led, setLed] = useState();
    const [pirSensitivity, setPirSensitivity] = useState();
    const [numberPulsePir, setNumberPulsePir] = useState();
    const [parameters, setParameters] = useState({});

    const [detectorName, setDetectorName] = useState(null);
    const onRemoveDevice = () => {
    }

    const detectorId = decimalTypeToHex(selectedZone?.detector?.type) + selectedZone?.detector?.id;
    const update = async (part: Partial<Zone>) => {
        const zone = {...selectedZone, ...part};
        setSelectedZone(zone);
        await updateZone(selectedHubId, zone);
    }
    const updateZoneEnable = (value) => {
        update({disabled: Number(!value)})
    }
    const updateAutoByPass = (value) => {
        const number = Number(value);
        const val = !isNaN(number) ? number : 0;
        if (val >= 0 && val <= 10) {
            update({autoDisableCount: val});
        }
    }
    const updateLED = async (value) => {
        // setLed(value);
        // await detectorLedON(selectedHubId, detectorId, () => {});
    }
    const updatePirSensitivity = (value) => {
     //   await pi
    }
    const updateByPassEnabled = (value) => {
        update({userCanDisable: Number(value)});
    }
    const updateZoneType = (value) => {
    }

    const updateMicrowaveSensitivity = (value) => {
    }
    const updateMicrowavePulse = (value) => {
    }
    const updateNumberPulsePir = (value) => {
    }
    const updateAntiMaskSensitivity = (value) => {
    }
    const updateAntiMaskClass = (value) => {
    }
    const updateAntimaskResponseTime = (value) => {
    }
    const resetAntiMask = () => {
    }
    const updateSvTransmittTime = (value) => {
    }
    const renderFirstPage = () => {
        return <View>

            <ListItem containerStyle={styles.listItem}>
                <SwitchRow labelText={'zoneEnable'}
                           showExclamation={true}
                           isEnabled={!selectedZone.disabled}
                           onValueChange={updateZoneEnable}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItem}>
                <ListItem.Content>
                    {/*<ListItem.Title><ListItemTitle title={''} oneLine={true}/></ListItem.Title>*/}
                    <ListItem.Title><ListItemValue numberOfLines={1} value={t(shabbatStatus)}/></ListItem.Title>
                </ListItem.Content>
                <TouchableOpacity onPress={() => navigate(SCREENS.ShabbatStatusModal, {zoneId: selectedZone?.id})}>
                    {/*<ListItem.Title><ListItemValue numberOfLines={1} value={t(shabbatStatus)}/></ListItem.Title>*/}
                    <IconSvg name={IconName.ShabbatStatus}/>
                </TouchableOpacity>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItemFirst}>
                <ZoneDelay enterDelaySeconds={selectedZone.enterDelay} exitDelaySeconds={selectedZone.exitDelay}
                           onUpdate={update}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItemFirst}>
                <ListItem.Content>
                    <View style={$row}>
                        <ListItem.Title><ListItemTitle title={'zoneType'}/></ListItem.Title>
                        <View style={styles.exclamation}>
                            <ImageSvg.Exclamation/>
                        </View>
                    </View>
                </ListItem.Content>
                <TouchableOpacity onPress={updateZoneType} style={$row}>
                    <ListItem.Title><ListItemValue value={t('instant')}/></ListItem.Title>
                </TouchableOpacity>
                <ChevronIcon direction={ChevronIconDir.down} size={24} disabled={true}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItemFirst}>
                <SwitchRow labelText={'byPassEnabled'}
                           showExclamation={true}
                           isEnabled={!!selectedZone.userCanDisable}
                           onValueChange={updateByPassEnabled}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItemFirst}>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'autoBypass'}/></ListItem.Title>
                </ListItem.Content>
                <ListItem.Title><ListItemValue style={{width: 260}} value={t('cycles')}/></ListItem.Title>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItemFirst}>
                <View style={$flex1}>
                    <TextInput
                        value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                        style={styles.autoByPassInput}
                        placeholder={'1-10'}
                        placeholderTextColor={palette.gray0}
                        keyboardType={'numeric'}
                        maxLength={2}
                        onChangeText={updateAutoByPass}/>
                </View>
                <SwitchRow labelText={''}
                           showExclamation={false}
                           isEnabled={selectedZone.autoDisableCount > 0}
                           onValueChange={updateAutoByPass}/>
            </ListItem>
            <DividerGradient/>
        </View>
    }
    const renderResponses = () => {
        return <View>
            <SectionTitle title={'zoneResponses'} style={{paddingVertical: spacing.md}}/>
            <DividerGradient/>

            <ListItem.Accordion containerStyle={styles.advancedSettingsSection}
                                icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.RoundButton}/>}
                                content={<ListItem.Content>
                                    <ListItem.Title>
                                        <ListItemTitle
                                            style={styles.advancedSettingsTitle}
                                            title={'advancedSettings'}/>
                                    </ListItem.Title>
                                </ListItem.Content>}
                                isExpanded={expanded}
                                onPress={() => setExpanded(!expanded)}>
                <Text style={[$textWhite, $textSemiBold]}>{t('adjustment')}</Text>

                <ListItem containerStyle={[$listItem, {padding: 0}]}>
                    <SwitchRow labelText={'LED'}
                               showExclamation={false}
                               isEnabled={led}
                               onValueChange={updateLED}
                    />
                </ListItem>

                {
                    // detectorSupportsFeature(detectorName, DetectorFeatureEnum.PirSensitivity1) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureEnum.PirSensitivity1}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={pirSensitivity}
                            style={styles.advancedSettingsInput}
                            placeholder={'1-20'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={updatePirSensitivity}/>
                    </ListItem>
                }

                {
                    // detectorSupportsFeature(detectorName, DetectorFeatureEnum.PirPulseNumber1) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureEnum.PirPulseNumber1}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={numberPulsePir}
                            style={styles.advancedSettingsInput}
                            placeholder={'0-3'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={updateNumberPulsePir}/>
                    </ListItem>
                }


                {
                    // detectorSupportsFeature(detectorName, DetectorFeatureEnum.MicrowaveSensitivity) &&

                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureEnum.MicrowaveSensitivity}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={microwaveSensitivity}
                            style={styles.advancedSettingsInput}
                            placeholder={'0-30'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={updateMicrowaveSensitivity}/>
                    </ListItem>
                }

                {
                    // detectorSupportsFeature(detectorName, DetectorFeatureEnum.MicrowavePulseNumber) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureEnum.MicrowavePulseNumber}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={microwavePulse}
                            style={styles.advancedSettingsInput}
                            placeholder={'1-20'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={updateMicrowavePulse}/>
                    </ListItem>
                }

                {
                    // detectorSupportsFeature(detectorName, DetectorFeatureEnum.AntimaskSensitivity) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureEnum.AntimaskSensitivity}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={antimaskSensitivity}
                            style={styles.advancedSettingsInput}
                            placeholder={'0-10'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={updateAntiMaskSensitivity}/>
                    </ListItem>}

                {
                    // detectorSupportsFeature(detectorName, DetectorFeatureEnum.AntimaskClass) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={DetectorFeatureEnum.AntimaskClass}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={antimaskClass}
                            style={styles.advancedSettingsInput}
                            placeholder={'0-10'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={updateAntiMaskClass}/>
                    </ListItem>
                }

                {
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureEnum.AntimaskResponseTime}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                            style={styles.advancedSettingsInput}
                            placeholder={'1-120'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={3}
                            onChangeText={updateAntimaskResponseTime}/>
                    </ListItem>
                }

                {
                    // detectorSupportsFeature(detectorName, DetectorFeatureEnum.ResetAntimaskButton) &&
                    <ListItem containerStyle={[$listItem, {padding: 0, paddingBottom: spacing.xxs}]}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureEnum.ResetAntimaskButton}/></ListItem.Title>
                        </ListItem.Content>
                        <TouchableOpacity style={styles.resetButton} onPress={resetAntiMask}>
                            <IconSvg color={palette.white} name={IconName.Reset}/>
                        </TouchableOpacity>
                    </ListItem>}
                <DividerGradient/>

                {
                    <ListItem containerStyle={styles.svTrasmitt}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={'svTransmittTime'}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                            style={styles.svTransmittTimeInput}
                            placeholder={'15-999'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={3}
                            onChangeText={updateSvTransmittTime}/>
                    </ListItem>
                }
            </ListItem.Accordion>
        </View>
    }
    const renderDeviceSettings = () => {
        return <View>
            <SectionTitle title={'deviceParameters'}/>
            <ListItem containerStyle={styles.deviceParameter}>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'firmwareVersion'}/></ListItem.Title>
                </ListItem.Content>
                <View style={$row}>
                    <ListItem.Title><ListItemValue value={firmwareVersion}/></ListItem.Title>
                </View>
            </ListItem>

            <ListItem containerStyle={styles.deviceParameter}>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'deviceID'}/></ListItem.Title>
                </ListItem.Content>
                <View style={$row}>
                    <ListItem.Title><ListItemValue value={deviceID}/></ListItem.Title>
                </View>
            </ListItem>
        </View>
    }

    useEffect(() => {
        if (zoneId && zones) {
            setSelectedZone(zones.find(zone => zone.id === zoneId));
            setZoneId(zoneId);
        }
    }, [zoneId, zones]);

    useEffect(() => {
        if (!selectedHubId || !selectedZone) {
            return;
        }
        setDetectorName(getDetectorName(selectedZone));
        setDownloadUrl(`images/devices/${selectedHubId}/${selectedZone?.name}`);
    }, [selectedHubId, selectedZone]);

    useEffect(() => {
        // "1,2,3,4,5,6,7,8,9,10"
        //  01, 02, 03, 04, 05, 06, 07, 08, 09, 0A, 0B, 0C, 0D, 0E, 0F , 10
    }, [selectedZone]);

    if (!selectedZone) {
        return <Loader/>
    }

    return (<ScrollView>
            <View>
                <CameraImage style={styles.imageStyle} placeholderStyle={styles.placeholderStyle} showCamera={true}
                             downloadUrl={downloadUrl}/>

                <View style={styles.zoneName}>
                    <TextLabelBold text={selectedZone?.name}/>
                    <View style={styles.imageContainer}><ImageSvg.Tag/></View>
                </View>
            </View>
            <ScreenX preset={'scroll'} contentContainerStyle={styles.container} safeAreaEdges={["top", "bottom"]}>
                {renderFirstPage()}
                {renderResponses()}
                {renderDeviceSettings()}
                <View style={styles.removeDevice}>
                    <View style={$screenPadding}>
                        <Button style={$transparentButtonStyle}
                                textStyle={$textWhite}
                                title={'removeDevice'}
                                onPress={onRemoveDevice}/>
                    </View>
                </View>
            </ScreenX>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        ...$screenWithPadding,
        ...$flex1,
    },
    removeDevice: {paddingVertical: spacing.xxxl},
    imageStyle: {
        width: responsiveSize(185),
        height: responsiveSize(110),
        borderRadius: 0,
    },
    imageContainer: {
        paddingHorizontal: spacing.xs
    },
    zoneName: {
        ...$zoneFeaturesRow,
        position: 'absolute',
        bottom: 0,
        left: 20
    },
    placeholderStyle: {
        borderRadius: 0,
        width: responsiveSize(185),
        height: responsiveSize(110),
    },
    selectPicker: {
        ...$textSmall,
        color: palette.white,
    },
    picker: {
        paddingHorizontal: 0,
        marginHorizontal: 0,
        marginVertical: 0,
        paddingVertical: 0,
        maxHeight: 54,
        width: 280,
        backgroundColor: palette.black,
        borderRadius: $borderRadius
    },
    pickerItem: {
        ...$textSmall,
        color: palette.gray3,
    },
    listItemFirst: {
        ...$listItem,
        paddingHorizontal: 0,
        paddingVertical: spacing.xs
    },
    advancedSettingsSection: {
        ...$listItem,
        paddingHorizontal: 0
    },
    advancedSettingsTitle: {...$textSemiBold, fontSize: typography.fontSize.normal},
    listItem: {
        ...$listItem,
        paddingHorizontal: 0,
        paddingVertical: spacing.xs
    },
    deviceParameter: {...$listItem, padding: 0, paddingVertical: spacing.xxxs},
    exclamation: {
        paddingHorizontal: spacing.xxl,
        top: 3
    },
    resetButton: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.xxs
    },
    autoByPassInput: {...$zoneFeaturesInput, width: 60},
    advancedSettingsInput: {...$zoneFeaturesInput, width: 75},
    svTrasmitt: {
        ...$listItem,
        padding: 0,
        paddingVertical: spacing.md,
        paddingBottom: spacing.xl
    },
    svTransmittTimeInput: {...$zoneFeaturesInput, width: 90}
})


