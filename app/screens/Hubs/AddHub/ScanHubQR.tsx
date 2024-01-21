import React, {FC, useState} from "react"
import {SCREENS} from "../../index";
import {HubStackScreenProps, HubStackScreenList} from "../../../navigators";
import {Button, TextInput} from "../../../components";
import {$textCenter, $textWhite} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Text, TextStyle, View, ViewStyle} from "react-native";
import {palette} from "../../../theme";
import {spacing} from "../../../theme";
import {ErrorType, useStore} from "../../../store";
import {RouteProp} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {onNavigationLeave} from "../../../hooks/onNavigationLeave";
import {createExpirationTime} from "../../../utils/expirationTime";
import {HubUnit} from "../../../store/devices.store";
import {UserRole} from "../../../types";
import {normalize} from "@rneui/themed";
import useKeyboardListener from "../../../hooks/useKeyboardListener";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {Spinner} from "../../../components/Spinner";

export interface ScanHubQRRouteParams {
  code?: string;
}

interface ScanHubQRRoute extends RouteProp<HubStackScreenList, SCREENS.AddHubScanQR> {
  params?: ScanHubQRRouteParams | any
}

interface ScanHubQRScreenProps extends HubStackScreenProps<SCREENS.AddHubScanQR> {
  navigation: NativeStackNavigationProp<HubStackScreenList, SCREENS.AddHubScanQR>,
  route: ScanHubQRRoute;
  onSuccess: (hubDeviceId: string, hubName: string) => void;
}

export const ScanHubQR: FC<ScanHubQRScreenProps> = ({onSuccess}: ScanHubQRScreenProps) => {

  const {t} = useTranslation();
  const {setIsKeyboardOpen, isKeyboardOpen} = useKeyboardListener();
  const {registerHubDevice, checkHubDeviceExist, error, setError} = useStore();
  const hubIdRegex = /^\d{15,}\.?\d*$/;
  const [hubName, setHubName] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [hubId, setHubId] = useState<string>('');
  const [isEditable] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isValid, setIsValid] = useState(true);

  const handleHubNameChange = (value: string) => {
    if (value && error) {
      setError('')
    }
    // setIsValid(hubIdRegex.test(hubId));
    setHubName(value);
  }

  const handlePasscodeChange = (value: string) => {
    if (value && error) {
      setError('')
    }
    setCode(value?.trim())
  }

  const handleIdChange = (value: string) => {
    if (value && error) {
      setError('')
    }
    setHubId(value?.trim());
  }

  const onCancelPress = () => {
    setHubId('');
    setCode('');
    setHubName('');
    setError('')
  }

  onNavigationLeave(() => {
    onCancelPress();
  });

  const onScan = (value?: string) => {
    setTimeout(() => {
      handleIdChange(value);
    }, 200);
  }

  const handleOnPressContinue = async () => {
    setError('');
    if (!isValid) {
      setError({code: ErrorType.InvalidSerialNumber})
      return;
    }
    setIsLoading(true);
    setIsKeyboardOpen(false);
    const userHub: HubUnit = {
      code: parseInt(code),
      expirationTime: createExpirationTime(),
      role: UserRole.Technician,
    }
    const deviceId = hubId;
    const deviceName = hubName;
    try {
      const exist = await checkHubDeviceExist(deviceId);
      if (exist) {
        setError({code: ErrorType.AlreadyExistValidation});
        return;
      }
    } catch (e) {
      console.log('checkHubDeviceExist error', e);
    }
    registerHubDevice(deviceId, userHub, deviceName, () => onSuccess(deviceId, deviceName)).then(res => {
    }).catch(e => {
      console.log('registerHubDevice error', e);
    });
    setIsLoading(false);
  };


  return (
    <ScanScreen headerTitle={'pleaseAddYourHub'}
                showScanner={!isKeyboardOpen}
                onScan={value => onScan(value)}>

      <View style={$inputs}>
        {/*<Text style={$orText}>{t('or')}</Text>*/}
        <TextInput
          clearButtonMode={"always"}
          letterSpacing={1}
          autoCorrect={false}
          editable={isEditable}
          style={$input}
          selectTextOnFocus={false}
          value={hubName}
          placeholderTextColor={palette.white}
          placeholder={'enterHubName'}
          onChange={handleHubNameChange}/>
        <TextInput
          clearButtonMode={"always"}
          letterSpacing={1}
          style={$input}
          autoCorrect={false}
          editable={isEditable}
          selectTextOnFocus={false}
          placeholderTextColor={palette.white}
          value={code}
          placeholder={'enterPasscode'}
          onChange={handlePasscodeChange}/>
        <TextInput
          clearButtonMode={"always"}
          letterSpacing={1}
          autoCorrect={false}
          editable={isEditable}
          style={$input}
          selectTextOnFocus={false}
          value={hubId}
          placeholderTextColor={palette.white}
          placeholder={'enterID'}
          onChange={handleIdChange}/>
        <Text style={$error}>{t(error)}</Text>
      </View>
      <View style={$buttons}>
        <Button
          disabled={isLoading}
          onPress={handleOnPressContinue} title={'continue'}/>
      </View>
      {isLoading && <Spinner/>}
    </ScanScreen>
  )
}
const $input: TextStyle = {color: palette.white};

const $buttons: ViewStyle = {
  flex: 1,
  justifyContent: 'flex-end',
  paddingBottom: spacing.lg,
}

const $inputs: ViewStyle = {
  justifyContent: "center",
  marginHorizontal: spacing.md,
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
  minHeight: 45,
  color: palette.orange,
}

