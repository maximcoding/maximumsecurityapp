import React, {useCallback, useEffect, useState} from "react";
import {Alert, Text, TextStyle, View, ViewStyle} from "react-native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {useTranslation} from "react-i18next";

import {Avatar} from "../../../../components/Avatar/Avatar";
import {ScreenX} from "../../../../components";
import {PageTitle} from "../../../../components/Titles/PageTitle";
import {PressTamperAnimation} from "./PressTamperAnimation";
import CountdownTimer from "../../../../components/Countdown/Countdown.tsx";
import {palette, spacing} from "../../../../theme";
import {$bottomButton, $screenWithPadding} from "../../../../shared/styles";
import {SCREENS} from "../../../index";

import {databaseRef, DBEventType, useApiService} from "../../../../services/api.service";
import {cmdZoneLearnStart, cmdZoneLearnStop} from "../../../../services/commands";
import {useStore} from "../../../../store/app.store";
import {useDetectorValidator} from "../../../../hooks/useDetectorValidator";
import {useAndroidToast} from "../../../../hooks/useAndroidToast";
import {goBack, navigate} from "../../../../navigators";
import {
    buildSerialFromReported,
    ISerialWithReported, isHex, IValidSerialWithReport, uniqueByKey,
} from "../../../../utils/detector-utils";
import {ErrorMessage, InfoMessage, ValidationMessage} from "../../../../types/error";
import {AddDeviceStackList, AddDeviceStackScreenProps} from "../../../../navigators/Home/AddDeviceStack";
import {Zone} from "../../../../types/zone";
import {SystemParamPartition} from "../../../../types/systemParams";
import {Loader} from "../../../../components/Loader.tsx";


interface PressTamperScreenProps extends AddDeviceStackScreenProps<SCREENS.PressTamperScreen> {
    navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.PressTamperScreen>;
    route: any;
    onSuccess: (zone: Zone, partition: SystemParamPartition, goForward?: number) => void;
}


export const PressTamperScreen = (props: PressTamperScreenProps) => {
        const RETRY_TIMOUT_SEC = 90;
        const {t} = useTranslation();
        const {showToast} = useAndroidToast();
        const {validateValues, validateAndSave, error, inputValid, parseValue} = useDetectorValidator();
        const {removeReportedDetectors, getZones} = useApiService();
        const {uid, selectedHubId, loadZones} = useStore();

        const commandTime = new Date();

        const [showPressTamper, setShowPressTamper] = useState(true);

        const retryZoneCommand = (res) => {
            if (res && commandTime && !res.includes("OK") && !res.includes(commandTime?.getTime()?.toString())) {
                showToast(t(InfoMessage.retryZoneLearn));
                cmdZoneLearnStart(uid, selectedHubId);
            }
        };

        const onTimeout = async (intervalId: number) => {
            clearInterval(intervalId);
            props.navigation.goBack();
        };
        const reportedCallBack = async (snapshot) => {
            // const reported = {"68318E": {"cfg": 1, "parameters": "0A,02,00,00,00,00,00,00,01,00,00,", "sts": 3, "type": 2, "updated": "2025-04-07 21:10:00"}, "active": 1}
            const reported = snapshot?.val();
            if (!reported) {
                return;
            }
            const hasActive = Object.keys(reported)?.some(key => key === "active");
            const hasDetectorIds = Object.keys(reported)?.some(isHex);
            const withValidValues: IValidSerialWithReport[] = validateValues(reported, commandTime);
            if (!hasActive || !hasDetectorIds || !withValidValues.length) {
                return;
            }
            const invalidReported: string[] = withValidValues?.filter(obj => !obj.valid).map(obj => obj.reportedDetectorId);
            if (invalidReported?.length) {
                console.log('invalid reported detector ids :', invalidReported.join(', '));
            }
            if (withValidValues.length) {
                const zones: Zone[] = await getZones(selectedHubId);
                const existingIds = zones.map(zone => zone.detector.id)
                if (withValidValues.length) {
                    const newValues = withValidValues.map(obj => obj.reportedDetectorId);
                    const hasNewValues = newValues.filter(reportedDetectorId => !existingIds.includes(reportedDetectorId));
                    console.log('has new reported values from save :', !!hasNewValues.length);
                    if (hasNewValues?.length) {
                        await handleSaveReportedData(withValidValues);
                    }
                }
            }
        };

        const handleSaveReportedData = async (newData) => {
            try {
                const results = await Promise.all(
                    newData.map(async (obj: ISerialWithReported) => {
                        try {
                            const result = await validateAndSave(obj.serial);
                            return {obj, result};
                        } catch (err) {
                            return {obj, result: {data: null, isValid: false, error: err}};
                        }
                    })
                );
                const saved = results.filter(res => res.result?.data);
                if (saved.length > 0) {
                    navigate(SCREENS.AddDetectorSuccess, saved[0].result.data);
                }
            } catch (err) {
                console.error("Failed to process reportedDataToSave", err);
            }
        };

        const filterFailedResults = (results: { obj: ISerialWithReported, result: { data: any, isValid: boolean } }[]) => {
            const failed = results.filter(res => !res?.result?.data || !res?.result?.isValid);
            if (failed.length) {
                const failedIds = failed?.map(result => {
                    const [hexType, hexId] = parseValue(result?.obj?.serial);
                    return hexId;
                });
                Alert.alert(t(ErrorMessage.CouldNotSaveReportedDevice), failedIds.join(', '));
            }
            return failed?.length;
        }


        // Effects
        useEffect(() => {
            if (error) {
                Alert.alert(error);
                loadZones();
            }
        }, [error]);

        useEffect(() => {
            if (selectedHubId) {
                const ref = databaseRef(`devices/${selectedHubId}/reported/detectors`);
                ref.on(DBEventType.value, reportedCallBack);
                cmdZoneLearnStart(uid, selectedHubId);
                setShowPressTamper(true);
                return () => {
                    setShowPressTamper(false);
                    cmdZoneLearnStop(uid, selectedHubId);
                    ref.off('value', reportedCallBack);
                };
            }
        }, [selectedHubId]);

        return (
            <ScreenX style={styles.screen} preset="scroll" contentContainerStyle={styles.container}
                     safeAreaEdges={["top", "bottom"]}>
                <Avatar style={styles.avatar} placeholderTop={-12} placeholderHeight={90} placeholderWidth={90}/>
                <PageTitle style={styles.pageTitle} title="pressTamper"/>
                <PressTamperAnimation show={showPressTamper}/>
                {!showPressTamper && <Loader text="loading"/>}
                {error && <Text style={styles.error}>{t(error)}</Text>}
                <View style={styles.bottomButton}>
                    <CountdownTimer initialSeconds={RETRY_TIMOUT_SEC} onTimeout={onTimeout}/>
                </View>
            </ScreenX>
        );
    }
;

// Styles
const styles = {
    screen: {
        ...$screenWithPadding,
    } as ViewStyle,

    container: {
        flex: 1,
    } as ViewStyle,

    avatar: {
        height: 72,
        width: 72,
        marginBottom: spacing.sm,
    } as ViewStyle,

    pageTitle: {
        fontSize: 24,
    } as TextStyle,

    error: {
        flexDirection: "row",
        textAlign: "center",
        justifyContent: "center",
        height: 20,
        paddingTop: spacing.md,
        color: palette.orange,
    } as TextStyle,

    bottomButton: {
        ...$bottomButton,
        flex: 1,
    } as ViewStyle,
};
