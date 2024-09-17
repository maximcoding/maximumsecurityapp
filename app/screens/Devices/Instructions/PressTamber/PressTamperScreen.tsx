import {Alert, Text, TextStyle, View} from "react-native";
import {Avatar} from "../../../../components/Avatar/Avatar";
import {fontSize, palette, spacing} from "../../../../theme";
import React, {useEffect, useState} from "react";
import {$bottomButton, $screenWithPadding} from "../../../../shared/styles";
import {SCREENS} from "../../../index";
import {databaseRef, DBEventType, useApiService} from "../../../../services/api.service";
import {useStore} from "../../../../store/app.store";
import {PageTitle} from "../../../../components/Titles/PageTitle";
import {useDetectorValidator} from "../../../../hooks/useDetectorValidator";
import {useTranslation} from "react-i18next";
import {AddDeviceStackList, AddDeviceStackScreenProps} from "../../../../navigators/Home/AddDeviceStack";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {Zone} from "../../../../types/zone";
import {SystemParamPartition} from "../../../../types/systemParams";
import {useAndroidToast} from "../../../../hooks/useAndroidToast";
import {decimalTypeToHex} from "../../../../utils/detector-utils";
import {PressTamperAnimation} from "./PressTamperAnimation";
import {Loader} from "../../../../components/Loader";
import {Button, ScreenX} from "../../../../components";
import {InfoMessage} from "../../../../types/error";
import {zoneLearnStart} from "../../../../services/commands";
import CountdownTimer from "../../../../components/Countdown/Countdown.tsx";
import {goBack, navigate} from "../../../../navigators";

interface PressTamperScreenProps extends AddDeviceStackScreenProps<SCREENS.InstructionsPressTamper> {
    navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.InstructionsPressTamper>,
    route: any;
    onContinue: (zone: Zone, partition: SystemParamPartition) => void;
}

export const PressTamperScreen = (props: PressTamperScreenProps) => {

    const {t} = useTranslation();
    const {uid, selectedHubId, loadZones} = useStore();

    const {removeReportedDetectors} = useApiService();
    const {showToast} = useAndroidToast();
    const {validateValue, validateAndSave, error, inputValid, _alreadyExist, parseValue} = useDetectorValidator();

    const [showPressTamper, setShowPressTamper] = useState(false);
    const [serialNumber, setSerialNumber] = useState<string>();

    const [detectorListener, setDetectorListener] = useState();
    const [commandListener, setCommandListener] = useState();
    const [reportedDetectorRef, setReportedDetectorRef] = useState<any>();
    const [reportedDetectorCmdRef, setReportedDetectorCmdRef] = useState<any>();
    const [learning, setLearning] = useState(false);
    const handleDone = () => {
        loadZones();
        navigate(SCREENS.AddDetectorDeviceAllProducts);
    }
    const [commandTime, setCommandTime] = useState<string>();
    const saveData = async (serialNumber: string) => {
        validateAndSave(serialNumber)
            .then((succeed) => {
                if (succeed) {
                    // @ts-ignore
                    const {zone, partition} = succeed;
                    const {onContinue} = props;
                    onContinue && onContinue(zone, partition);
                    unListenReportedDetector();
                    unListenReportedCommand();
                } else {
                    const [hexType, hexId] = parseValue(serialNumber);
                    _alreadyExist(hexId);
                }
            }).catch(e => {
            Alert.alert('could not add ' + serialNumber, e);
        });
    }

    useEffect(() => {

    }, []);

    const parseReportedDetector = (res) => {
        const keys = Object.keys(res || {});
        const serial = keys.find(key => !key.includes('active'));
        const hexType = Number(res[serial]?.type) || null;
        if (serial && hexType) {
            const sn = `${decimalTypeToHex(hexType)}-${serial.trim()}`;
            if (!serialNumber) {
                // {"CD55CA": {"type": 3, "updated": "2024-01-02 14:40:35"}, "active": 1}
                validateValue(sn);
                setSerialNumber(sn);
            }
        }
    }

    const retryZoneCommand = (res) => {
        if (res && commandTime) {
            if (!res?.includes('OK') && !res?.includes(commandTime)) {
                showToast(t(InfoMessage.retryZoneLearn));
                zoneCommand();
            }
        }
    }

    useEffect(() => {
        if (error) {
            Alert.alert(error);
            handleDone()
        }
    }, [error]);

    const listenReportedCommand = () => {
        if (commandListener) {
            return;
        }
        try {
            let listener = reportedDetectorCmdRef.on(DBEventType.value, snapshot => {
                const res = snapshot?.val();
                // retryZoneCommand(res);
            });
            setCommandListener(listener);
        } catch (e) {
            // Alert.alert(e);
        }
    }
    const listenReportedDetector = () => {
        if (detectorListener) {
            return;
        }
        try {
            let listener = reportedDetectorRef.on(DBEventType.value, snapshot => {
                const res = snapshot?.val();
                if (!res) {
                    return;
                }
                parseReportedDetector(res);
            });
            setDetectorListener(listener);
        } catch (e) {
            // Alert.alert(e);
        }
    }
    const unListenReportedDetector = () => reportedDetectorRef.off(DBEventType.value, detectorListener);
    const unListenReportedCommand = () => reportedDetectorRef.off(DBEventType.value, commandListener);

    const commandResponse = (res) => {
        try {
            if (!res) {
                return;
            }
            showToast(res);
        } catch (e) {
            console.log('e')
            // Alert.alert(e);
        }
    }

    const zoneCommand = async () => {
        setLearning(true);
        await removeReportedDetectors(selectedHubId);
        await zoneLearnStart(uid, selectedHubId, commandResponse);
        if (__DEV__) {
            showToast('learn start');
        }
        const time = new Date().getTime().toString();
        setCommandTime(time);
    }

    useEffect(() => {
        if (selectedHubId) {
            if (!reportedDetectorRef) {
                const dbRef = databaseRef(`devices/${selectedHubId}/reported/detectors`);
                setReportedDetectorRef(dbRef);
            }
            if (!reportedDetectorCmdRef) {
                const dbRef = databaseRef(`devices/${selectedHubId}/reported/cmd`);
                setReportedDetectorCmdRef(dbRef);
            }
        }
    }, [selectedHubId]);

    useEffect(() => {
        if (!selectedHubId) {
            return;
        }
        if (!showPressTamper) {
            setShowPressTamper(true);
        }
    }, []);

    useEffect(() => {
        if (learning) {
            return;
        }
        if (!showPressTamper) {
            zoneCommand();
        }
    }, [showPressTamper]);

    useEffect(() => {
        listenReportedCommand();
    }, [selectedHubId, reportedDetectorCmdRef]);

    useEffect(() => {
        listenReportedDetector();
    }, [selectedHubId, reportedDetectorRef]);

    useEffect(() => {
        if (inputValid && !!serialNumber) {
            setShowPressTamper(false);
            // unlisten all
            saveData(serialNumber);
        }
    }, [inputValid, serialNumber]);

    useEffect(() => {
        if (error) {
        }
    }, [error]);

    const [showResend, setShowResend] = useState(false);
    const onTimeout = () => {
        setLearning(false)
        setShowResend(true);
    }

    const onRetryPress = () => {
        setShowResend(false);
        if (learning) {
            return;
        }
        zoneCommand();
    }

    return (<ScreenX
            style={$screenWithPadding}
            preset={'scroll'}
            contentContainerStyle={{flex: 1}}
            safeAreaEdges={["top", "bottom"]}>

            <Avatar style={avatar$}
                    placeholderTop={-12}
                    placeholderHeight={90}
                    placeholderWidth={90}/>

            <PageTitle style={{fontSize: 24}} title={'pressTamper'}/>

            <PressTamperAnimation show={showPressTamper}/>

            {!showPressTamper && <Loader text={'loading'}/>}

            {error && <Text style={$error}>{t(error)}</Text>}

            <View style={[$bottomButton, {flex: 1}]}>
                {!showResend && <CountdownTimer initialSeconds={90} onTimeout={onTimeout}/>}
                {showResend && <Button onPress={onRetryPress} title={t('retry')}></Button>}
            </View>

        </ScreenX>
    )
}

export const avatar$ = {
    height: 72,
    width: 72,
    marginBottom: spacing.sm,
};

const $error: TextStyle = {
    flexDirection: 'row',
    textAlign: 'center',
    justifyContent: 'center',
    height: 20,
    paddingTop: spacing.md,
    color: palette.orange,
}

const $success: TextStyle = {
    flex: 1,
    textAlign: 'center',
    fontSize: fontSize.xlarge,
    fontWeight: 'bold',
    color: palette.green,
}
