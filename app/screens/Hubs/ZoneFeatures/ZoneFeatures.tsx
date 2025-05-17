import {$transparentButtonStyle, Button, IconSvg, ScreenX} from "../../../components";
import {Alert, StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native";
import {
    $borderRadius,
    $flex1, $grayedOut,
    $listItem,
    $row,
    $screenPadding,
    $screenWithPadding,
    $textSemiBold,
    $textSmall, $textSmallGray, $textSmallWhite,
    $textWhite
} from "../../../shared/styles";
import {RouteProp} from "@react-navigation/native";
import {goBack, HubStackScreenList, navigate} from "../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {HomeStackParamList} from "../../../navigators/Home/HomeStack";
import React, {useEffect, useState} from "react";
import {SwitchRow} from "./components/shared/SwitchRow";
import {ZoneDelay} from "./components/ZoneDelay";
import {TextLabelBold} from "./components/shared/TextLabel";
import {$featuresScreenInput, $zoneFeaturesRow} from "./components/shared/styles";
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
import {DetectorParamIndex, DetectorFeatureType, detectorSupportsFeature} from "./detector.features.ts";
import {cmdDetectorLedON, cmdWriteDetParams, cmdDetParamsAntiMask} from "../../../services/commands.ts";
import {ZoneTypeEnum} from "./ZoneTypeModal.tsx";
import {ConfirmRemoveModal} from "../../../components/Modal/ConfirmRemoveModal.tsx";
import {UserRole} from "../../../types";
import {useUserAcl} from "../../../hooks/useUserAcl.tsx";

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

    const {role} = useUserAcl()
    const {zoneId} = route.params;
    const {selectedHubId, zones, setIsLoading, uid, loadZones, isLoading, updateZone} = useStore();
    const {saveDetectorParams, removeZone, getDetectorParams} = useApiService();
    const [isModalVisible, setModalVisible] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<Zone>();
    const {selectedZone, setSelectedZone, shabbatStatus, setZoneId, setShabbatStatus} = useShabbatStatus();
    const {t} = useTranslation();
    const [supportParams, hasSupportParams] = useState<boolean>(false);
    const [downloadUrl, setDownloadUrl] = useState('');
    const [expanded, setExpanded] = useState(true);
    const [autoBypass, setAutoByPass] = useState(selectedZone?.autoDisableCount);

    const [firmwareVersion, setFirmwareVersion] = useState('----');
    const [deviceID, setDeviceID] = useState('');

    const [zoneType, setZoneType] = useState(selectedZone?.counterEventNum ? ZoneTypeEnum.Delay : ZoneTypeEnum.Instant);

    const [parameters, setParameters] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const [pirSensitivity1, setPirSensitivity1] = useState<number>(0);
    const [numberPulsePir1, setNumberPulsePir1] = useState<number>(0);

    const [pirSensitivity2, setPirSensitivity2] = useState<number>(0);
    const [numberPulsePir2, setNumberPulsePir2] = useState<number>(0);

    const [microwaveSensitivity, setMicrowaveSensitivity] = useState<number>(0);
    const [microwavePulse, setMicrowavePulse] = useState<number>();

    const [antimaskSensitivity, setAntimaskSensitivity] = useState<number>(0);
    const [antimaskClass, setAntimaskClass] = useState(0);
    const [antimaskResponseTime, setAntimaskResponseTime] = useState(0);
    const [led, setLed] = useState<boolean>(false);
    const [sleepTime, setSleepTime] = useState(0);
    const [sleepTimeResolution, setSleepTimeResolution] = useState(0);

    const [detectorName, setDetectorName] = useState(null);
    const onRemoveDevice = async () => {
        setModalVisible(true);
        setItemToRemove(selectedZone);
    }

    const confirmRemove = async () => {
        try {
            await removeZone(selectedHubId, selectedZone.id);
            await loadZones();
            goBack();
        } catch (err) {
            Alert.alert("Could not remove zone from device", err?.message);
        }
    };
    const hideConfirmModal = () => setModalVisible(false);

    let getDetector = async () => {
        return getDetectorParams(selectedHubId, zoneId);
    }

    useEffect(() => {
        getDetector().then(res => hasSupportParams(!!res.params))
            .catch(err => {
                console.log('hasSupportParams', err);
            });
    }, [selectedHubId, zoneId]);

    const cmdParamsWrite = async () => await cmdWriteDetParams(uid, selectedHubId, selectedZone?.detector?.id, (res) => {
    });
    const cmdLedOn = async () => await cmdDetectorLedON(uid, selectedHubId, selectedZone?.detector?.id, (res) => {
    });
    const cmdResetAntimask = async () => {
    }
    const convertParamsToDecimals = (params: string) => {
        return (params ? params : '0,0,0,0,0,0,0,0,0,0,0')
            ?.split(',')
            ?.map((value => parseInt(value, 16)))
    }
    const convertParamsToHex = (params: number[]) => params?.map(value => value.toString(16)?.toUpperCase()).join(',').toString();
    const detectorId = decimalTypeToHex(selectedZone?.detector?.type) + selectedZone?.detector?.id;
    const updateZoneFeature = async (part: Partial<Zone>) => {
        const zone = {...selectedZone, id: zoneId, ...part};
        setSelectedZone(zone);
        updateZone(selectedHubId, zone, null, true);
    }
    const updateZoneEnable = (value) => updateZoneFeature({disabled: Number(!value)})
    const updateUserDisabled = (value) => updateZoneFeature({userDisabled: Number(!value)})

    const updateAutoByPass = (value) => {
        const number = Number(value);
        let val = !isNaN(number) ? number : 0;
        setAutoByPass(val);
        updateZoneFeature({autoDisableCount: val});
    }
    const updatePirSensitivity1 = async (value) => {
        setPirSensitivity1(Number(value));
        const detector = await getDetector();
        const params = convertParamsToDecimals(detector.params);
        params[DetectorParamIndex[DetectorFeatureType.PirSensitivity1]] = Number(value);
        await saveDetectorParams(selectedHubId, zoneId, detectorId, convertParamsToHex(params));
        await cmdParamsWrite();
    }

    const updateNumberPulsePir1 = async (value) => {
        setNumberPulsePir1(Number(value));
        const detector = await getDetector();
        const params = convertParamsToDecimals(detector.params);
        params[DetectorParamIndex[DetectorFeatureType.PirPulseNumber1]] = Number(value);
        await saveDetectorParams(selectedHubId, zoneId, detectorId, convertParamsToHex(params));
        await cmdParamsWrite();
    }

    const updatePirSensitivity2 = async (value) => {
        setPirSensitivity2(Number(value));
        const detector = await getDetector();
        const params = convertParamsToDecimals(detector.params);
        params[DetectorParamIndex[DetectorFeatureType.PirSensitivity2]] = Number(value);
        await saveDetectorParams(selectedHubId, zoneId, detectorId, convertParamsToHex(params));
        await cmdParamsWrite();
    }

    const updateNumberPulsePir2 = async (value) => {
        setPirSensitivity2(Number(value));
        const detector = await getDetector();
        const params = convertParamsToDecimals(detector.params);
        params[DetectorParamIndex[DetectorFeatureType.PirPulseNumber2]] = Number(value);
        await saveDetectorParams(selectedHubId, zoneId, detectorId, convertParamsToHex(params));
        await cmdParamsWrite();
    }

    const updateMicrowaveSensitivity = async (value) => {
        setMicrowaveSensitivity(Number(value));
        const detector = await getDetector();
        const params = convertParamsToDecimals(detector.params);
        params[DetectorParamIndex[DetectorFeatureType.MicrowaveSensitivity]] = Number(value);
        await saveDetectorParams(selectedHubId, zoneId, detectorId, convertParamsToHex(params));
        await cmdParamsWrite();
    }
    const updateMicrowavePulse = async (value) => {
        setMicrowavePulse(Number(value));
        const detector = await getDetector();
        const params = convertParamsToDecimals(detector.params);
        params[DetectorParamIndex[DetectorFeatureType.MicrowavePulseNumber]] = Number(value);
        await saveDetectorParams(selectedHubId, zoneId, detectorId, convertParamsToHex(params));
        await cmdParamsWrite();
    }
    const updateAntiMaskSensitivity = async (value) => {
        setAntimaskSensitivity(Number(value));
        const detector = await getDetector();
        const params = convertParamsToDecimals(detector.params);
        params[DetectorParamIndex[DetectorFeatureType.AntimaskSensitivity]] = Number(value);
        await saveDetectorParams(selectedHubId, zoneId, detectorId, convertParamsToHex(params));
        await cmdParamsWrite();
    }

    const updateSleepTime = async (value) => {
        setSleepTime(value);
        const detector = await getDetector();
        const params = convertParamsToDecimals(detector.params);
        params[DetectorParamIndex[DetectorFeatureType.SleepTime]] = Number(value);
        await saveDetectorParams(selectedHubId, zoneId, detectorId, convertParamsToHex(params));
        await cmdParamsWrite();
    }

    const updateSleepResolution = async (value) => {
        setSleepTimeResolution(value);
        const detector = await getDetector();
        const params = convertParamsToDecimals(detector.params);
        params[DetectorParamIndex[DetectorFeatureType.SleepTimeSec]] = Number(value);
        await saveDetectorParams(selectedHubId, zoneId, detectorId, convertParamsToHex(params));
        await cmdParamsWrite();
    }

    const updateLED = async (value) => {
        setLed(value);
        const detector = await getDetector();
        const params = convertParamsToDecimals(detector.params);
        params[DetectorParamIndex[DetectorFeatureType.Led]] = Number(value);
        await saveDetectorParams(selectedHubId, zoneId, detectorId, convertParamsToHex(params));
        await cmdParamsWrite();
    }
    const updateAntiMaskClass = (value) => {
        setAntimaskClass(Number(value)); // TODO save to Cloud
    }
    const updateAntimaskResponseTime = (value) => {
        setAntimaskResponseTime(Number(value)); // TODO save to Cloud
    }

    const updateByPassEnabled = async (value) => updateZoneFeature({
        userCanDisable: Number(value),
        userDisabled: Number(value) === 0 ? 0 : selectedZone.userDisabled
    });
    const resetAntiMask = async () => cmdDetParamsAntiMask(uid, selectedHubId, selectedZone?.detector?.id, () => {
    });
    const updateSvTransmittTime = async (value) => updateZoneFeature({keepAlive: Number(value)});
    const updateSoundType = (value) => {
    }
    const updateActiveTime = (value) => {
    }

    const renderFirstPage = () => {
        return <View>

            {role === UserRole.Technician && <ListItem containerStyle={styles.listItem}>
                <SwitchRow labelText={'zoneEnable'}
                           showExclamation={true}
                           isEnabled={!selectedZone.disabled}
                           onValueChange={updateZoneEnable}/>
            </ListItem>}
            {role === UserRole.Technician && <DividerGradient/>}

            <ListItem containerStyle={[styles.listItem, !selectedZone.userCanDisable ? $grayedOut : {}]}>
                <SwitchRow labelText={'disableTemporary'}
                           showExclamation={true}
                           isEnabled={!selectedZone.userDisabled}
                           onValueChange={updateUserDisabled}/>
            </ListItem>
            <DividerGradient/>

            {role === UserRole.Technician && <DividerGradient/>}

            <ListItem containerStyle={styles.listItem}>
                <ListItem.Content>
                    <View style={[$row, {paddingVertical: spacing.xs}]}>
                        {/*<ListItem.Title><ListItemTitle title={''} oneLine={true}/></ListItem.Title>*/}
                        <ListItem.Title><ListItemValue numberOfLines={1} value={t(shabbatStatus)}/></ListItem.Title>
                    </View>
                </ListItem.Content>
                <TouchableOpacity onPress={() => navigate(SCREENS.ShabbatStatusModal, {zoneId: selectedZone?.id})}>
                    {/*<ListItem.Title><ListItemValue numberOfLines={1} value={t(shabbatStatus)}/></ListItem.Title>*/}
                    <IconSvg name={IconName.ShabbatStatus}/>
                </TouchableOpacity>
            </ListItem>
            <DividerGradient/>

            {selectedZone?.counterEventNum > 0 && <ListItem containerStyle={styles.listItemFirst}>
                <ZoneDelay enterDelaySeconds={selectedZone.enterDelay} exitDelaySeconds={selectedZone.exitDelay}
                           onUpdate={updateZoneFeature}/>
            </ListItem>}
            <DividerGradient/>

            {isLoading && <Loader text="loading"/>}
            <ListItem containerStyle={styles.listItemFirst}>
                <ListItem.Content>
                    <View style={[$row, {paddingVertical: spacing.xs}]}>
                        <ListItem.Title><ListItemTitle title={'zoneType'}/></ListItem.Title>
                        <View style={styles.exclamation}><ImageSvg.Exclamation/></View>
                    </View>
                </ListItem.Content>
                <TouchableOpacity onPress={() => navigate(SCREENS.ZoneTypeModal, {zoneId})}>
                    <ListItem.Title><ListItemValue value={t(zoneType)}/></ListItem.Title>
                </TouchableOpacity>
                <ChevronIcon direction={ChevronIconDir.down} size={24} disabled={true}/>
            </ListItem>
            <DividerGradient/>

            {role === UserRole.Technician && <ListItem containerStyle={styles.listItemFirst}>
                <SwitchRow labelText={'byPassEnabled'}
                           showExclamation={true}
                           isEnabled={!!selectedZone.userCanDisable}
                           onValueChange={updateByPassEnabled}/>
            </ListItem>}
            {role === UserRole.Technician && <DividerGradient/>}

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
                        value={autoBypass ? autoBypass + '' : null}
                        style={styles.autoByPassInput}
                        placeholder={'1-10'}
                        placeholderTextColor={palette.gray0}
                        keyboardType={'numeric'}
                        maxLength={2}
                        onChangeText={updateAutoByPass}/>
                </View>
                <SwitchRow labelText={''}
                           showExclamation={false}
                           isEnabled={autoBypass > 0}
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

                {
                    // PARAM 9
                    detectorSupportsFeature(detectorName, DetectorFeatureType.Led) &&
                    <ListItem containerStyle={[$listItem, {padding: 0}]}>
                        <SwitchRow labelText={'LED'}
                                   showExclamation={false}
                                   isEnabled={led}
                                   onValueChange={updateLED}
                        />
                    </ListItem>
                }
                {
                    // PARAM 0
                    detectorSupportsFeature(detectorName, DetectorFeatureType.PirSensitivity1) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureType.PirSensitivity1}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={pirSensitivity1 ? pirSensitivity1?.toString() : null}
                            style={styles.advancedSettingsInput}
                            placeholder={'1-20'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={updatePirSensitivity1}/>
                    </ListItem>
                }{
                // PARAM 1
                detectorSupportsFeature(detectorName, DetectorFeatureType.PirPulseNumber1) &&
                <ListItem containerStyle={styles.listItem}>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle
                            title={DetectorFeatureType.PirPulseNumber1}/></ListItem.Title>
                    </ListItem.Content>
                    <TextInput
                        value={numberPulsePir1 ? numberPulsePir1?.toString() : null}
                        style={styles.advancedSettingsInput}
                        placeholder={'1-3'}
                        placeholderTextColor={palette.gray0}
                        keyboardType={'numeric'}
                        maxLength={2}
                        onChangeText={updateNumberPulsePir1}/>
                </ListItem>
            }
                {
                    // PARAM 2
                    detectorSupportsFeature(detectorName, DetectorFeatureType.PirSensitivity2) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureType.PirSensitivity2}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={pirSensitivity2 ? pirSensitivity2?.toString() : null}
                            style={styles.advancedSettingsInput}
                            placeholder={'0-20'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={updatePirSensitivity2}/>
                    </ListItem>
                }{
                // PARAM 3
                detectorSupportsFeature(detectorName, DetectorFeatureType.PirPulseNumber2) &&
                <ListItem containerStyle={styles.listItem}>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={DetectorFeatureType.PirPulseNumber2}/></ListItem.Title>
                    </ListItem.Content>
                    <TextInput
                        value={numberPulsePir2 ? numberPulsePir2?.toString() : null}
                        style={styles.advancedSettingsInput}
                        placeholder={'1-3'}
                        placeholderTextColor={palette.gray0}
                        keyboardType={'numeric'}
                        maxLength={2}
                        onChangeText={updateNumberPulsePir2}/>
                </ListItem>
            }
                {
                    // PARAM 4
                    detectorSupportsFeature(detectorName, DetectorFeatureType.MicrowaveSensitivity) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureType.MicrowaveSensitivity}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={microwaveSensitivity ? microwaveSensitivity?.toString() : null}
                            style={styles.advancedSettingsInput}
                            placeholder={'0-30'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={updateMicrowaveSensitivity}/>
                    </ListItem>
                }{
                // PARAM 5
                detectorSupportsFeature(detectorName, DetectorFeatureType.MicrowavePulseNumber) &&
                <ListItem containerStyle={styles.listItem}>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle
                            title={DetectorFeatureType.MicrowavePulseNumber}/></ListItem.Title>
                    </ListItem.Content>
                    <TextInput
                        value={microwavePulse ? microwavePulse?.toString() : null}
                        style={styles.advancedSettingsInput}
                        placeholder={'1-20'}
                        placeholderTextColor={palette.gray0}
                        keyboardType={'numeric'}
                        maxLength={2}
                        onChangeText={updateMicrowavePulse}/>
                </ListItem>
            }
                {
                    // PARAM 6
                    detectorSupportsFeature(detectorName, DetectorFeatureType.AntimaskSensitivity) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureType.AntimaskSensitivity}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={antimaskSensitivity ? antimaskSensitivity?.toString() : null}
                            style={styles.advancedSettingsInput}
                            placeholder={'0-10'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={updateAntiMaskSensitivity}/>
                    </ListItem>}

                {
                    detectorSupportsFeature(detectorName, DetectorFeatureType.AntimaskClass) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={DetectorFeatureType.AntimaskClass}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={antimaskClass ? antimaskClass?.toString() : null}
                            style={styles.advancedSettingsInput}
                            placeholder={'0-10'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={updateAntiMaskClass}/>
                    </ListItem>
                }

                {
                    detectorSupportsFeature(detectorName, DetectorFeatureType.AntimaskResponseTime) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureType.AntimaskResponseTime}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={antimaskResponseTime ? antimaskResponseTime?.toString() : null}
                            style={styles.advancedSettingsInput}
                            placeholder={'20-120'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={3}
                            onChangeText={updateAntimaskResponseTime}/>
                    </ListItem>
                }

                {
                    detectorSupportsFeature(detectorName, DetectorFeatureType.SleepTime) &&
                    <ListItem containerStyle={styles.listItem}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={t(DetectorFeatureType.SleepTime)}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={sleepTime ? sleepTime?.toString() : null}
                            style={styles.sleepTimeInput}
                            placeholder={'20-120'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={3}
                            onChangeText={updateSleepTime}/>
                    </ListItem>
                }

                {
                    detectorSupportsFeature(detectorName, DetectorFeatureType.SleepTimeSec) &&
                    <ListItem containerStyle={{...styles.listItem, ...$row}}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureType.SleepTimeSec}/></ListItem.Title>
                        </ListItem.Content>
                        {[0, 1].map((item) => (
                            <TouchableOpacity key={item}
                                              onPress={() => updateSleepResolution(item)}
                                              style={sleepTimeResolution == item ? styles.selectedDay : styles.defaultDay}>
                                <Text
                                    style={sleepTimeResolution === item ? $textSmallWhite : $textSmallGray}>{item === 0 ? 'sec' : 'min'}</Text>
                            </TouchableOpacity>
                        ))}
                    </ListItem>
                }

                {
                    // det params antiMask {ASDDBAS}
                    detectorSupportsFeature(detectorName, DetectorFeatureType.ResetAntimaskButton) &&
                    <ListItem containerStyle={[$listItem, {padding: 0, paddingBottom: spacing.xxs}]}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={DetectorFeatureType.ResetAntimaskButton}/></ListItem.Title>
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
                            value={selectedZone.keepAlive ? selectedZone.keepAlive + '' : null}
                            style={styles.svTransmittTimeInput}
                            placeholder={'15-999'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={3}
                            onChangeText={updateSvTransmittTime}/>
                    </ListItem>
                }
            </ListItem.Accordion>
            <ConfirmRemoveModal
                title={'deviceRemoval'}
                isVisible={isModalVisible}
                removeText={`${selectedZone.name}?`}
                onDismiss={hideConfirmModal}
                onConfirm={confirmRemove}
            />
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
                    <ListItem.Title><ListItemTitle title={'deviceName'}/></ListItem.Title>
                </ListItem.Content>
                <View style={$row}>
                    <ListItem.Title><ListItemValue value={t(detectorName)}/></ListItem.Title>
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
            const foundZone = zones.find(zone => zone.id === zoneId);
            setSelectedZone(foundZone);
            setAutoByPass(foundZone?.autoDisableCount);
            setZoneType(foundZone?.counterEventNum ? ZoneTypeEnum.Delay : ZoneTypeEnum.Instant)
            setZoneId(zoneId);
        }
    }, [zoneId, zones]);

    useEffect(() => {
        if (!selectedHubId || !selectedZone) {
            return;
        }
        setIsLoading(false);
        const detectorName = getDetectorName(selectedZone);
        setDetectorName(detectorName);
        setDeviceID(selectedZone.detector.id);
        setDownloadUrl(`images/devices/${selectedHubId}/${selectedZone?.name}`);
    }, [selectedHubId, selectedZone]);

    useEffect(() => {
        const paramsStr = selectedZone?.detector?.params;
        if (paramsStr?.length) {
            const params = convertParamsToDecimals(paramsStr);
            setParameters(params);
            setPirSensitivity1(params[DetectorParamIndex[DetectorFeatureType.PirSensitivity1]]);
            setNumberPulsePir1(params[DetectorParamIndex[DetectorFeatureType.PirPulseNumber1]]);
            setPirSensitivity2(params[DetectorParamIndex[DetectorFeatureType.PirSensitivity2]]);
            setNumberPulsePir2(params[DetectorParamIndex[DetectorFeatureType.PirPulseNumber2]]);
            setMicrowaveSensitivity(params[DetectorParamIndex[DetectorFeatureType.MicrowaveSensitivity]])
            setMicrowavePulse(params[DetectorParamIndex[DetectorFeatureType.MicrowavePulseNumber]]);
            setAntimaskSensitivity(params[DetectorParamIndex[DetectorFeatureType.AntimaskSensitivity]]);
            setLed(Boolean(params[DetectorParamIndex[DetectorFeatureType.Led]]));
            setSleepTime(params[DetectorParamIndex[DetectorFeatureType.SleepTime]]);
            setSleepTimeResolution(params[DetectorParamIndex[DetectorFeatureType.SleepTimeSec]] || 0);
        }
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
    autoByPassInput: {...$featuresScreenInput, width: 60},
    advancedSettingsInput: {...$featuresScreenInput, width: 75},
    sleepTimeInput: {...$featuresScreenInput, width: 85},
    svTrasmitt: {
        ...$listItem,
        padding: 0,
        paddingVertical: spacing.md,
        paddingBottom: spacing.xl
    },
    svTransmittTimeInput: {...$featuresScreenInput, width: 90},
    defaultDay: {
        width: 60,
        paddingHorizontal: spacing.xs,
        marginHorizontal: spacing.xxxs,
        color: palette.white,
        borderRadius: 2,
        borderWidth: 1,
        alignContent: 'center',
        justifyContent: 'center',
        alignItems: "center",
        backgroundColor: palette.blackLight,
        borderColor: palette.gray4
    },
    selectedDay: {
        width: 60,
        paddingHorizontal: spacing.xs,
        marginHorizontal: spacing.xxxs,
        color: palette.white,
        borderRadius: 2,
        borderWidth: 1,
        alignContent: 'center',
        justifyContent: 'center',
        alignItems: "center",
        backgroundColor: palette.green2,
        borderColor: palette.gray4
    },
})


