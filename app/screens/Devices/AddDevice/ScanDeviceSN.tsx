import React, {FC, useState} from "react"
import {SCREENS} from "../../index";
import {Button, TextInput} from "../../../components";
import {$textCenter, $textSmallWhite, $textWhite} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {fontSize, palette, spacing} from "../../../theme";
import {RouteProp} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {onNavigationLeave} from "../../../hooks/onNavigationLeave";
import {normalize} from "@rneui/themed";
import useKeyboardListener from "../../../hooks/useKeyboardListener";
import {AddDeviceStackList, AddDeviceStackScreenProps} from "../../../navigators/Home/AddDeviceStack";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {ChevronIcon, ChevronIconDir} from "../../../components/Header/ChevronIcon";
import {navigate} from "../../../navigators";
import {Detector} from "../../../types/detectors";
import {useDetectorValidator} from "../../../hooks/useDetectorValidator";
import {Zone} from "../../../types/zone";
import {SystemParamPartition} from "../../../types/systemParams";

export interface ScanDeviceSNRouteParams {
  code?: string;
}

interface ScanDeviceSNRoute extends RouteProp<AddDeviceStackList, SCREENS.AddDetectorDeviceScanSN> {
  params?: ScanDeviceSNRouteParams | any
}

interface ScanDeviceSNScreenProps extends AddDeviceStackScreenProps<SCREENS.AddDetectorDeviceScanSN> {
  navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.AddDetectorDeviceScanSN>,
  route: ScanDeviceSNRoute;
  onContinue: (zone: Zone, partition: SystemParamPartition) => void;
}

export const ScanDeviceSN: FC<ScanDeviceSNScreenProps> = (props?: ScanDeviceSNScreenProps) => {
  const {t} = useTranslation();
  const {isKeyboardOpen} = useKeyboardListener();
  const [serialNumber, setSerialNumber] = useState<string>(null);
  const [isEditable] = useState(true);

  const {
    maxLength,
    validateAndSave,
    validateValue,
    setError,
    error,
  } = useDetectorValidator();

  const handleContinue = async () => {
    try {
      const onSuccess = (zone, partition) => {
        const {onContinue} = props;
        onContinue && onContinue(zone, partition);
      }
      await validateAndSave(serialNumber, onSuccess);
    } catch (e) {
      setError(e);
    }
  };

  const handleSerialNumberChange = (value: string) => {
    const val = value?.trim();
    validateValue(val);
    setSerialNumber(val)
  }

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
          style={$textSmallWhite}
          letterSpacing={1}
          autoCorrect={false}
          maxLength={maxLength}
          editable={isEditable}
          selectTextOnFocus={false}
          value={serialNumber}
          placeholderTextColor={palette.white}
          placeholder={'enterSN'}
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
        <Button onPress={handleContinue} title={'continue'}/>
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

