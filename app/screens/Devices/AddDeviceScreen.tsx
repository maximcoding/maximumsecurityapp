import React, {FC, useEffect, useState} from "react"
import {NAVIGATIONS, SCREENS} from "../index";
import {DevicesNavigatorParamList, DevicesNavigatorProps, navigate} from "../../navigators";
import {Screen} from "../../components/Screen";
import {Button, TextInput} from "../../components";
import {$screenCenter, $textError, $titleStyle} from "../../shared/styles";
import {useTranslation} from "react-i18next";
import {Text, TextStyle, ViewStyle} from "react-native";
import {palette} from "../../theme/themes";
import {spacing, typography} from "../../theme";
import {ErrorType, useAppStore} from "../../store";
import {RouteProp} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {onNavigationLeave} from "../../hooks/onNavigationLeave";
import {createExpirationTime} from "../../utils/expirationTime";
import {IUserDevice} from "../../store/devices.store";
import {UserRole} from "../../types";
import {useApiService} from "../../services/api.service";


export interface AddDeviceRouteParams {
  code: string;
}

interface AddDeviceRoute extends RouteProp<DevicesNavigatorParamList, SCREENS.AddDevice> {
  params: AddDeviceRouteParams | any
}

interface AddDeviceScreenProps extends DevicesNavigatorProps<SCREENS.AddDevice> {
  navigation: NativeStackNavigationProp<DevicesNavigatorParamList, SCREENS.AddDevice>,
  route: AddDeviceRoute;
}

export const AddDeviceScreen: FC<AddDeviceScreenProps> = ({navigation, route}: AddDeviceScreenProps) => {

  const [deviceId, setDeviceId] = useState<string>('');
  const [isEditable] = useState(true);
  const {code} = route.params;
  const {registerUserDevice, checkUserDeviceExist, error, setError} = useAppStore();
  const {t} = useTranslation();

  const isDeviceIdValid = () => {
    if (deviceId === '') {
      setError({code: ErrorType.IsEmptyValidation})
      return false;
    }
    return true;
  }

  const onTextChange = (value: string) => {
    if (value && error) {
      setError('')
    }
    setDeviceId(value?.trim());
  }

  const onSavePress = async () => {
    if (isDeviceIdValid()) {
      const userDevice: IUserDevice = {
        code: parseInt(code),
        expirationTime: createExpirationTime(),
        role: UserRole.Technician,
      }
      const exist = await checkUserDeviceExist(deviceId);
      if (exist) {
        setError({code: ErrorType.AlreadyExistValidation})
        return;
      }
      const onSuccess = () => {
        navigation.popToTop();
        navigation.goBack(null);
        navigate(NAVIGATIONS.ControlMenuTabs, {deviceId});
      };
      await registerUserDevice(deviceId, userDevice, onSuccess);
    }
  };

  const onCancelPress = () => {
    setDeviceId('');
    setError('')
  }

  onNavigationLeave(() => {
    onCancelPress();
  })

  return (<Screen style={$screenCenter}>
      <Text style={$titleStyle}>{t('enterDeviceQRCode')}</Text>
      <TextInput
        style={$textInput}
        clearButtonMode={"always"}
        letterSpacing={1}
        autoCorrect={false}
        editable={isEditable}
        selectTextOnFocus={false}
        value={deviceId} placeholder={''}
        onChange={onTextChange}/>
      <Text style={$error}>{t(error)}</Text>
      <Button onPress={onSavePress} title={'save'}/>
      <Button textStyle={$androidClearButtonText} style={$androidClearButton} onPress={onCancelPress}
              title={'cancel'}/>

    </Screen>
  )
}


const $androidClearButton: ViewStyle = {
  borderColor: palette.borderColor,
}
const $androidClearButtonText: TextStyle = {
  color: palette.white
}

const $textInput: TextStyle = {
  fontSize: typography.fontSize.mini,
  fontWeight: '600',
  paddingHorizontal: spacing.lg
}

const $error: TextStyle = {
  flexDirection: 'row',
  textAlign: 'center',
  justifyContent: 'center',
  height: 20,
  color: palette.danger,
}

