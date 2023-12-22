import React, {FC, useState} from "react"
import {SCREENS} from "../../index";
import {Button, TextInput} from "../../../components";
import {$textCenter, $textWhite} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {fontSize, palette, spacing} from "../../../theme";
import {ErrorType, useStore} from "../../../store";
import {RouteProp} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {onNavigationLeave} from "../../../hooks/onNavigationLeave";
import {normalize} from "@rneui/themed";
import useKeyboardListener from "../../../hooks/useKeyboardListener";
import {AddDeviceStackList, AddDeviceStackScreenProps} from "../../../navigators/Home/AddDeviceStack";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {ChevronIcon, ChevronIconDir} from "../../../components/Header/ChevronIcon";
import {navigate} from "../../../navigators";
import {useApiService} from "../../../services/api.service";
import {defaultZoneObject} from "../../../types/zone";
import {Detector, DetectorTypeId, DetectorTypeName} from "../../../types/detectors";

export interface ScanDeviceSNRouteParams {
  code?: string;
}

interface ScanDeviceSNRoute extends RouteProp<AddDeviceStackList, SCREENS.AddDetectorDeviceScanSN> {
  params?: ScanDeviceSNRouteParams | any
}

interface ScanDeviceSNScreenProps extends AddDeviceStackScreenProps<SCREENS.AddDetectorDeviceScanSN> {
  navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.AddDetectorDeviceScanSN>,
  route: ScanDeviceSNRoute;
  onContinue: (detector: Detector) => void;
}

export const ScanDeviceSN: FC<ScanDeviceSNScreenProps> = (props?: ScanDeviceSNScreenProps) => {

  const {addZone, addDetector} = useApiService();
  const {error, setError, selectedHubId, uid} = useStore();
  const {t} = useTranslation();
  const {isKeyboardOpen} = useKeyboardListener();

  const [isValid, setIsValid] = useState<boolean>(false);
  const [serialNumber, setSerialNumber] = useState<string>(null);
  const [isEditable] = useState(true);

  const handleSerialNumberChange = (value: string) => setSerialNumber(value?.trim())

  const handleContinuePress = async () => {
    setError('');
    if (!isValid) {
      setError({code: ErrorType.InvalidSerialNumber});
      return;
    }
    try {
      const newZone = defaultZoneObject();
      const zoneId = await addZone(selectedHubId, newZone);
      //TODO detect type
      const detector = {
        id: serialNumber,
        type: DetectorTypeId[DetectorTypeName.Guard],
        params: ''
      } as Detector;
      await addDetector(uid, selectedHubId, zoneId, detector);
      const {onContinue} = props;
      onContinue && onContinue(detector);
    } catch (e) {
      setError(e);
    }
  };

  const handleOtherOptionsPress = () => navigate(SCREENS.Instructions);

  const reset = () => {
    setSerialNumber('');
    setError('')
  }

  onNavigationLeave(() => reset());

  return (
    <ScanScreen headerTitle={'pleaseAddYourDevice'}
                showScanner={!isKeyboardOpen}
                onScan={(value) => setSerialNumber(value)}>
      <View style={$inputs}>
        {!isKeyboardOpen && <Text style={$orText}>{t('or')}</Text>}
        <TextInput
          clearButtonMode={"always"}
          style={{color: palette.white}}
          letterSpacing={1}
          autoCorrect={false}
          editable={isEditable}
          selectTextOnFocus={false}
          value={serialNumber}
          pattern={[
            '^.{6,}$', // min 6 chars
            '[0-9A-Fa-f]{6}', // hexadecimals only
          ]}
          maxLength={6}
          placeholderTextColor={palette.white}
          placeholder={'enterSN'}
          onValidation={isValid => setIsValid(isValid)}
          onChange={handleSerialNumberChange}/>
      </View>
      <Text style={$error}>{t(error)}</Text>

      <TouchableOpacity
        style={$otherOptionsStyle(isKeyboardOpen)}
        onPress={handleOtherOptionsPress}>
        <Text style={$otherOptionsText}>{t('otherOption')}</Text>
        <ChevronIcon size={24} styles={$otherOptionsBackIcon} direction={ChevronIconDir.right}/>
      </TouchableOpacity>

      <View style={$buttons}>
        <Button onPress={handleContinuePress} title={'continue'}/>
      </View>
    </ScanScreen>
  )
}

const $otherOptionsStyle = (isKeyboardOpen: boolean) => {
  return {
    flexDirection: 'row',
    paddingBottom: isKeyboardOpen ? spacing.xl : 0
  } as ViewStyle
};

const $otherOptionsText: TextStyle = {
  flex: 1,
  fontSize: fontSize.small,
  fontWeight: "500",
  color: palette.green,
  paddingHorizontal: spacing.xxs,
  textDecorationLine: 'underline',
  paddingBottom: 4
}

const $otherOptionsBackIcon: ViewStyle = {
  flex: 1,
};

const $buttons: ViewStyle = {
  flex: 1,
  justifyContent: 'flex-end',
  paddingBottom: spacing.lg,
}

const $inputs: ViewStyle = {
  flex: 1,
  justifyContent: "center",
  paddingVertical: spacing.md,
}

export const $orText: TextStyle = {
  ...$textWhite,
  ...$textCenter,
  fontWeight: 'bold',
  paddingTop: spacing.md,
  fontSize: normalize(14),
}


const $error: TextStyle = {
  flexDirection: 'row',
  textAlign: 'center',
  justifyContent: 'center',
  height: 20,
  color: palette.orange,
}

