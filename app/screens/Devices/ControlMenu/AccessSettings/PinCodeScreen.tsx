import React, {useCallback, useEffect, useState} from 'react';
import {StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle} from 'react-native';
import {palette} from "../../../../theme/themes";
import {PhoneDial} from "../../../../components/PhoneDial/PhoneDial";
import {useTranslation} from "react-i18next";
import {Screen} from "../../../../components/Screen";
import {
  $headerTitleStyle,
  $screenCenter,
  $textError,
  $titleStyle
} from "../../../../shared/styles";
import {DevicesNavigatorParamList, DevicesNavigatorProps, navigate} from "../../../../navigators";
import {NAVIGATIONS, SCREENS} from "../../../index";
import {ErrorType, useAppStore} from "../../../../store";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {RouteProp, useFocusEffect} from "@react-navigation/native";
import {IUserDevice} from "../../../../store/devices.store";
import {ListItemTitle} from "../../../../components/ListItemTitle";
import {spacing} from "../../../../theme";
import {onNavigationLeave} from "../../../../hooks/onNavigationLeave";


export enum PicCodeMode {
  enter = 'enter', // The user must enter a PIN code to access the app or feature.
  set = 'set', // The user can set up a new PIN code.
  locked = 'locked', // The user is locked out of the app or feature until they enter the correct PIN code.
  update = 'update' //  The user can update their PIN code.
}

export interface PinCodeScreenParams {
  deviceId: string;
  code?: number;
  mode: PicCodeMode;
}

interface PinCodeParamsRoute extends RouteProp<DevicesNavigatorParamList, SCREENS.PinCode> {
  params: PinCodeScreenParams | any
}

interface PinCodeScreenProps extends DevicesNavigatorProps<SCREENS.PinCode> {
  navigation: NativeStackNavigationProp<DevicesNavigatorParamList, SCREENS.PinCode>,
  route: PinCodeParamsRoute;
}


const MAX_ATTEMPTS = 3;

export const PinCodeScreen = (props?: PinCodeScreenProps) => {

  const {deviceId, mode, code}: PinCodeScreenParams = props?.route?.params;
  const {t} = useTranslation();
  const {
    devices,
    getUserDevice,
    updateUserDevice,
    setAttempts,
    deleteAttempts,
    lockUserDevice,
    error,
    setError
  } = useAppStore(state => state);
  const [userDevice, setUserDevice] = useState<IUserDevice | null>(null);
  const [isValid, setIsValid] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [pinCode, setPinCode] = useState<any>();

  const handleAttempt = async () => {
    if (devices[deviceId]) {
      let attempts = devices[deviceId].attempts;
      if (attempts == null) {
        attempts = 0;
      }
      attempts = attempts + 1;
      const userDevice = {...devices[deviceId], attempts: attempts};
      setUserDevice(userDevice);
      setAttempts(deviceId, userDevice);
      if (attempts === MAX_ATTEMPTS) {
        if (userDevice) {
          userDevice.isLocked = true;
          delete userDevice.attempts;
          await lockUserDevice(deviceId, userDevice);
          setError({code: ErrorType.DeviceLocked});
          setIsValid(false);
          setIsSubmitted(true);
        }
      }
    }
  };

  const validatePinCode = (code: string) => devices[deviceId]?.code === parseInt(code);

  const handleOnClear = () => {
    setPinCode('');
    setIsValid(false);
    setIsSubmitted(false);
  }

  const handleForgotPin = () => {

  }

  const handleOnChange = async (value: string) => {

    if (userDevice?.isLocked) {
      return;
    }

    setPinCode(value);
    const isSubmitted = value.length === 4;
    if (isSubmitted) {
      setIsSubmitted(isSubmitted);
      const code = parseInt(value);
      switch (mode) {
        case PicCodeMode.set:
          navigate(SCREENS.AddDevice, {code});
          break;
        case PicCodeMode.update:
          if (userDevice) {
            const valid = validatePinCode(value);
            setIsValid(valid);
            if (valid) {
              const updatedUserDevice: IUserDevice = {...userDevice, code};
              await updateUserDevice(deviceId, updatedUserDevice);
              // TODO toast
            }
          }
          break;
        case PicCodeMode.enter:
        default:
          const valid = validatePinCode(value);
          setIsValid(valid);
          if (valid) {
            if (userDevice) {
              deleteAttempts(deviceId, userDevice);
            }
            navigate(NAVIGATIONS.ControlMenuTabs, {deviceId, code});
          } else {
            await handleAttempt();
            setTimeout(() => {
              handleOnClear();
            }, 1000)
          }
      }
    }
  };

  const init = useCallback(() => {
    setIsValid(false);
    setIsSubmitted(false);
    if (deviceId) {
      getUserDevice(deviceId)
        .then((device: IUserDevice) => {
          setUserDevice(device)
          if (device.isLocked) {
            setError({code: ErrorType.DeviceLocked});
          }
        });
    }
  }, []);

  // useEffect(() => {
  //   init();
  // }, [])

  //clean
  onNavigationLeave(() => {
    handleOnClear();
  })

  // re-render
  // useFocusEffect(() => {
  // });

  const titleStyle = () => {
    if (isSubmitted) {
      if (isValid) {
        return styles.validState;
      } else {
        return styles.invalidState;
      }
    } else {
      return styles.initState;
    }
  }


  const renderAttempts = () => userDevice?.attempts != null && userDevice?.attempts < 3 &&
    <Text style={$attemptsText}>{t('attemptsLeft') + (MAX_ATTEMPTS - userDevice?.attempts)}</Text>;

  const renderError = () => error && <Text style={$textError}>{deviceId + ' ' + t(error)}</Text>;

  const renderTitle = () => !error && <ListItemTitle style={titleStyle()} title={t(mode) + ' ' + deviceId}/>;

  const renderForgotPin = () => deviceId && <Text style={$pinHelperLink}>{t('forgotPin')}</Text>;

  const renderHaveNoPin = () => !deviceId && <Text style={$pinHelperLink}>{t('haveNoPin')}</Text>;

  // const renderHelpForLocked = () => !deviceId && <Text style={$pinHelperLink}>{t('haveNoPin')}</Text>;

  return (
    <Screen style={$screenCenter}>
      {renderError()}
      {renderTitle()}
      <View style={$attemptsContainer}>{renderAttempts()}</View>
      <PhoneDial value={pinCode} onClear={handleOnClear} onChange={handleOnChange}/>
      <TouchableOpacity disabled={true} onPress={handleForgotPin}>
        {renderForgotPin()}
        {renderHaveNoPin()}
        {/*{renderHelpForLocked()}*/}
      </TouchableOpacity>
    </Screen>
  );
};

const $attemptsContainer: ViewStyle = {
  height: 30,
}

const $attemptsText: TextStyle = {
  paddingTop: spacing.xs,
  ...$textError
}

const $pinHelperLink: TextStyle = {
  paddingVertical: spacing.md,
  alignItems: 'center',
  textAlign: 'center',
  ...$headerTitleStyle,
  color: palette.disabled
}
const styles = StyleSheet.create({
  initState: {
    ...$titleStyle,
    color: palette.disabled
  },
  validState: {
    ...$titleStyle,
  },
  invalidState: {
    ...$titleStyle,
    color: palette.danger
  },
});

