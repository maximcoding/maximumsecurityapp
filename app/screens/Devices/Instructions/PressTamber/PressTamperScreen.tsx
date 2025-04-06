import React, {useEffect, useState} from "react";
import {Alert, Text, TextStyle, View, ViewStyle} from "react-native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {useTranslation} from "react-i18next";

import {Avatar} from "../../../../components/Avatar/Avatar";
import {Button, ScreenX} from "../../../../components";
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
import {navigate} from "../../../../navigators";
import {getSerialFromReportedDetector} from "../../../../utils/detector-utils";
import {InfoMessage} from "../../../../types/error";
import {AddDeviceStackList, AddDeviceStackScreenProps} from "../../../../navigators/Home/AddDeviceStack";
import {Zone} from "../../../../types/zone";
import {SystemParamPartition} from "../../../../types/systemParams";
import {Loader} from "../../../../components/Loader.tsx";
import {useIsFocused, useNavigation} from "@react-navigation/native";


interface PressTamperScreenProps extends AddDeviceStackScreenProps<SCREENS.PressTamperScreen> {
    navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.PressTamperScreen>;
    route: any;
    onSuccess: (zone: Zone, partition: SystemParamPartition, goForward?: number) => void;
}


export const PressTamperScreen = (props: PressTamperScreenProps) => {
    const RETRY_TIMOUT_SEC = 90;
    const {t} = useTranslation();
    const {uid, selectedHubId, loadZones} = useStore();
    const {removeReportedDetectors} = useApiService();
    const {showToast} = useAndroidToast();
    const {validateValue, validateAndSave, error, inputValid, _alreadyExist, parseValue} = useDetectorValidator();

    const [showPressTamper, setShowPressTamper] = useState(true);
    const [serialNumber, setSerialNumber] = useState<string>();

    const [detectorListener, setDetectorListener] = useState<any>(null);
    const [commandListener, setCommandListener] = useState<any>(null);
    const [reportedDetectorRef, setReportedDetectorRef] = useState<any>(null);
    const [reportedDetectorCmdRef, setReportedDetectorCmdRef] = useState<any>(null);
    const [learning, setLearning] = useState(false);
    const [commandTime, setCommandTime] = useState<string>();

    // Handlers
    const handleDone = () => {
        loadZones();
        navigate(SCREENS.AllProducts);
    };

    const saveData = async (serialNumber: string) => {
        try {
            const succeed: any = await validateAndSave(serialNumber);
            if (succeed) {
                unListenReportedDetector();
                unListenReportedCommand();
                setShowPressTamper(true);
                setSerialNumber(null);
                navigate(SCREENS.AddDetectorSuccess, succeed);
            } else {
                const [_, hexId] = parseValue(serialNumber);
                _alreadyExist(hexId);
            }
        } catch (e) {
            Alert.alert(`Could not add ${serialNumber}`, e);
        }
    };

    const commandResponse = (res) => {
        if (res) showToast(res);
    };

    const zoneCommand = async () => {
        if (learning) {
            return; // Prevent duplicate calls if already learning
        }
        setLearning(true);
        await removeReportedDetectors(selectedHubId);
        await cmdZoneLearnStart(uid, selectedHubId, commandResponse);
        setCommandTime(new Date().getTime().toString());
        if (__DEV__) showToast("Learn start");
    };

    const retryZoneCommand = (res) => {
        if (res && commandTime && !res.includes("OK") && !res.includes(commandTime)) {
            showToast(t(InfoMessage.retryZoneLearn));
            zoneCommand();
        }
    };

    // Listeners
    const listenReportedCommand = () => {
        if (!commandListener && reportedDetectorCmdRef) {
            const listener = reportedDetectorCmdRef.on(DBEventType.value, (snapshot) => retryZoneCommand(snapshot?.val()));
            setCommandListener(listener);
        }
    };

    const listenCallBack = (response) => {
        const sn = getSerialFromReportedDetector(response);
        if (!serialNumber && sn) {
            validateValue(sn);
            setSerialNumber(sn);
        }
    };
    const listenReportedDetector = () => {
        if (!detectorListener && reportedDetectorRef) {
            const listener = reportedDetectorRef.on(DBEventType.value, snapshot => listenCallBack(snapshot?.val()));
            setDetectorListener(listener);
        }
    };

    const unListenReportedDetector = () => {
        if (reportedDetectorRef && detectorListener) {
            reportedDetectorRef.off(DBEventType.value, detectorListener);
            setDetectorListener(null);
        }
    };

    const unListenReportedCommand = () => {
        if (reportedDetectorCmdRef && commandListener) {
            reportedDetectorCmdRef.off(DBEventType.value, commandListener);
            setCommandListener(null);
        }
    };

    // Effects
    useEffect(() => {
        if (error) {
            Alert.alert(error);
            handleDone();
        }
    }, [error]);

    useEffect(() => {
        if (selectedHubId) {
            setReportedDetectorRef(databaseRef(`devices/${selectedHubId}/reported/detectors`));
            setReportedDetectorCmdRef(databaseRef(`devices/${selectedHubId}/reported/cmd`));
        }
        return () => {
            unListenReportedDetector();
            unListenReportedCommand();
        };
    }, [selectedHubId]);

    useEffect(() => {
        if (showPressTamper) {
            zoneCommand();
        }
    }, [showPressTamper]);

    useEffect(() => {
        if (inputValid && serialNumber) {
            setShowPressTamper(false);
            saveData(serialNumber);
        }
    }, [inputValid, serialNumber]);

    const onTimeout = async (intervalId: number) => {
        removeReportedDetectors(selectedHubId);
        clearInterval(intervalId);
        cmdZoneLearnStart(uid, selectedHubId, commandResponse);
    };

    useEffect(() => {
        if (detectorListener && learning) {
            cmdZoneLearnStart(uid, selectedHubId, commandResponse);
        }
    }, [detectorListener]);


    const isFocused = useIsFocused();
    useEffect(() => {
        if (isFocused) {
            cmdZoneLearnStart(uid, selectedHubId, commandResponse);
        }
    }, [isFocused]);

    // TODO for TEST Purposes
    // useEffect(() => {
    // listenCallBack({"CD5512": {"type": 10, "updated": "2024-01-02 14:40:35"}, "active": 1});
    // }, [learning]);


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
};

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
