import {Text, TextStyle, View} from "react-native";
import {Avatar} from "../../../../components/Avatar/Avatar";
import {fontSize, palette, spacing} from "../../../../theme";
import React, {useEffect, useState} from "react";
import {$columnCenter, $screenWithPadding, $textWhite} from "../../../../shared/styles";
import {SCREENS} from "../../../index";
import {databaseRef, DBEventType, useApiService, writeFirebase} from "../../../../services/api.service";
import {ErrorType, useStore} from "../../../../store";
import {PageTitle} from "../../../../components/Titles/PageTitle";
import {useDetectorValidator} from "../../../../hooks/useDetectorValidator";
import {useTranslation} from "react-i18next";
import {AddDeviceStackList, AddDeviceStackScreenProps} from "../../../../navigators/Home/AddDeviceStack";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {Zone} from "../../../../types/zone";
import {SystemParamPartition} from "../../../../types/systemParams";
import {useAndroidToast} from "../../../../hooks/useAndroidToast";
import {decimalTypeToHex} from "../../../../utils/DetectorUtils";
import {PressTamperAnimation} from "./PressTamperAnimation";
import {RNAlert} from "../../../../components/RNAlert";
import {DetectorIdNameMap} from "../../../../types/detectors";
import {Loader} from "../../../../components/Loader";
import {Screen} from "../../../../components/Screen/Screen";
import {$indicatorStyle} from "../../../../components/PagesView/PagesView";
import {PageIndicator} from "react-native-page-indicator";
import {ScreenX} from "../../../../components";
import {onNavigationLeave} from "../../../../hooks/onNavigationLeave";

interface PressTamperScreenProps extends AddDeviceStackScreenProps<SCREENS.InstructionsPressTamper> {
  navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.InstructionsPressTamper>,
  route: any;
  onContinue: (zone: Zone, partition: SystemParamPartition) => void;
}

export const PressTamperScreen = (props: PressTamperScreenProps) => {

  const {t} = useTranslation();

  const {uid, selectedHubId} = useStore();

  const {
    removeReportedDetectors,
  } = useApiService();

  const {showToast} = useAndroidToast();
  const {validateValue, validateAndSave, error, setError, inputValid} = useDetectorValidator();


  const [showPressTamper, setShowPressTamper] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [zone, setZone] = useState<Zone>();
  const [partition, setPartition] = useState<SystemParamPartition>();
  const [serialNumber, setSerialNumber] = useState<string>();
  const [detectorListener, setDetectorListener] = useState();
  const [commandListener, setCommandListener] = useState();
  const [reportedDetectorRef, setReportedDetectorRef] = useState<any>();
  const [reportedCmdRef, setReportedCmdRef] = useState<any>();
  const [commandTime, setCommandTime] = useState<string>();

  const handleContinue = () => {
    const {onContinue} = props;
    onContinue && onContinue(zone, partition);
  };

  const saveData = async (serialNumber: string) => {
    validateAndSave(serialNumber)
      .then(succeed => {
        if (succeed) {
          onSuccess(succeed);
        }
      });
    const onSuccess = ({zone, partition}) => {
      setZone(zone);
      setPartition(partition);
      handleContinue();
    }
  }

  const parseReportedDetector = (res) => {
    const keys = Object.keys(res);
    const serial = keys?.length ? keys[0] : '';
    const hexType = Number(res[serial]?.type) || null;
    if (!!serial && hexType) {
      const serialNumber = decimalTypeToHex(hexType)?.concat('-')?.concat(serial?.trim());
      // {"CD55CA": {"type": 3, "updated": "2024-01-02 14:40:35"}}
      validateValue(serialNumber);
      setSerialNumber(serialNumber);
    }
  }

  const retryZoneCommand = (res) => {
    if (res && commandTime) {
      if (!res?.includes('OK') && !res?.includes(commandTime)) {
        setError({code: ErrorType.RetryZoneLearn});
        showToast(`retry zone learn ..`);
        zoneCommand();
      }
    }
  }

  const listenReportedCommand = () => {
    if (commandListener) {
      return;
    }
    try {
      let listener = reportedCmdRef.on(DBEventType.value, snapshot => {
        const res = snapshot?.val();
        retryZoneCommand(res);
      });
      setCommandListener(listener);
    } catch (e) {
      setError(e);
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
      setError(e);
    }
  }
  const unListenReportedDetector = () => reportedDetectorRef.off(DBEventType.value, detectorListener);
  const unListenReportedCommand = () => reportedDetectorRef.off(DBEventType.value, commandListener);

  const zoneCommandResponse = (res) => {
    try {
      if (!res) {
        return;
      }
      showToast(res);
    } catch (e) {
      setError(e);
    }
  }

  const zoneCommand = async () => {
    setError('');
    await removeReportedDetectors(selectedHubId);
    const time = new Date().getTime().toString();
    setCommandTime(time);
    const startCommand = `zone learn start : ${time} : ${uid}`;
    const path = `devices/${selectedHubId}/desired/cmd`;
    await writeFirebase(path, startCommand, (res) => zoneCommandResponse(res));
    showToast(startCommand);
  }

  useEffect(() => {
    if (selectedHubId) {
      if (!reportedDetectorRef) {
        const dbRef = databaseRef(`devices/${selectedHubId}/reported/detectors`);
        setReportedDetectorRef(dbRef);
      }
      if (!reportedCmdRef) {
        const dbRef = databaseRef(`devices/${selectedHubId}/reported/cmd`);
        setReportedCmdRef(dbRef);
      }
    }
  }, [selectedHubId]);

  useEffect(() => {
    if (!showPressTamper && selectedHubId) {
      setShowPressTamper(true);
      zoneCommand();
    }
  }, []);

  useEffect(() => {
    listenReportedCommand();
  }, [selectedHubId, reportedCmdRef]);

  useEffect(() => {
    listenReportedDetector();
  }, [selectedHubId, reportedDetectorRef]);

  useEffect(() => {
    if (inputValid && serialNumber) {
      setShowPressTamper(false);
      setShowSuccess(true);
      RNAlert(`Device recognized`, serialNumber);
      // unlisten all
      unListenReportedDetector();
      unListenReportedCommand();
      saveData(serialNumber);
    }
  }, [inputValid, serialNumber]);


  return (<ScreenX
      style={$screenWithPadding}
      preset={'scroll'}
      contentContainerStyle={{flex: 1}}
      safeAreaEdges={["top", "bottom"]}>

      <Avatar style={avatar$} placeholderHeight={90} placeholderWidth={90}/>
      <PageTitle style={{fontSize: 24}} title={'pressTamper'}/>
      <PressTamperAnimation show={showPressTamper}/>
      {!showPressTamper && <Loader text={'loading'}/>}
      {error && <Text style={$error}>{t(error)}</Text>}
      {showSuccess && <View style={$columnCenter}>
        <Text style={$success}>{t('success')}</Text>
        <Text style={[$textWhite, {fontWeight: 'bold'}]}>
          {DetectorIdNameMap[decimalTypeToHex(zone?.detector?.type)]}
          <Text style={$textWhite}> {'has been added'}</Text>
        </Text>
      </View>}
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
