import React, {FC, useState} from "react"
import {SCREENS} from "../../index";
import {DevicesNavigatorParamList, DevicesNavigatorProps, navigate} from "../../../navigators";
import {Button, ScreenX, TextInput} from "../../../components";
import {$screenTitle} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {palette} from "../../../theme/themes";
import {spacing} from "../../../theme";
import {ErrorType, useAppStore} from "../../../store";
import {RouteProp} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {onNavigationLeave} from "../../../hooks/onNavigationLeave";
import {createExpirationTime} from "../../../utils/expirationTime";
import {UserDevice} from "../../../store/devices.store";
import {UserRole} from "../../../types";
import {ImageSvg} from "../../../assets";
import {ScreenTitle} from "../../../components/ScreenTitle";
import {normalize} from "@rneui/themed";

export interface ScanDeviceRouteParams {
  code?: string;
}

interface ScanDeviceRoute extends RouteProp<DevicesNavigatorParamList, SCREENS.ScanDevice> {
  params?: ScanDeviceRouteParams | any
}

interface ScanDeviceScreenProps extends DevicesNavigatorProps<SCREENS.ScanDevice> {
  navigation: NativeStackNavigationProp<DevicesNavigatorParamList, SCREENS.ScanDevice>,
  route: ScanDeviceRoute;
  onSuccess: (deviceName: string) => void;
}

export const ScanDevice: FC<ScanDeviceScreenProps> = (props?: ScanDeviceScreenProps) => {

  const {route, onSuccess} = props;
  const [deviceId, setDeviceId] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [isEditable] = useState(true);
  const {registerUserDevice, checkUserDeviceExist, error, setError} = useAppStore();
  const {t} = useTranslation();

  const isDeviceIdValid = () => {
    if (deviceId === '') {
      setError({code: ErrorType.IsEmptyValidation})
      return false;
    }
    return true;
  }

  const handleDeviceIdChange = (value: string) => {
    if (value && error) {
      setError('')
    }
    setDeviceId(value?.trim());
  }

  const handlePasscodeChange = (value: string) => {
    if (value && error) {
      setError('')
    }
    setCode(value?.trim())
  }


  const onSavePress = async () => {
    if (isDeviceIdValid()) {
      const userDevice: UserDevice = {
        code: parseInt(code),
        expirationTime: createExpirationTime(),
        role: UserRole.Technician,
      }
      const exist = await checkUserDeviceExist(deviceId);
      if (exist) {
        setError({code: ErrorType.AlreadyExistValidation});
        return;
      }
      try {
        await registerUserDevice(deviceId, userDevice);
        onSuccess(deviceId);
      } catch (e) {
      }
    }
  };

  const onCancelPress = () => {
    setDeviceId('');
    setError('')
  }

  onNavigationLeave(() => {
    onCancelPress();
  });

  return (
    <ScreenX preset={'scroll'}>
      <View style={$photoContainer}>
        <View style={$container}>
          <ImageSvg.Photo style={$photo}/>
          <View style={$title}>
            <ScreenTitle title={t('pleaseAddYourHub')}/>
          </View>
          <TouchableOpacity style={$scanner}>
            <ImageSvg.HubScan/>
          </TouchableOpacity>

          <View style={$inputs}>

            <Text style={$orText}>{t('or')}</Text>

            <TextInput
              clearButtonMode={"always"}
              letterSpacing={1}
              autoCorrect={false}
              editable={isEditable}
              selectTextOnFocus={false}
              value={deviceId}
              placeholderTextColor={'#5C5D5F'}
              placeholder={'enterHubName'}
              onChange={handleDeviceIdChange}/>
            <TextInput
              clearButtonMode={"always"}
              letterSpacing={1}
              autoCorrect={false}
              editable={isEditable}
              selectTextOnFocus={false}
              placeholderTextColor={'#5C5D5F'}
              value={code}
              placeholder={'enterPasscode'}
              onChange={handlePasscodeChange}/>
          </View>
          <Text style={$error}>{t(error)}</Text>
          <View style={$buttons}>
            <Button onPress={onSavePress} title={'quickScan'}/>
          </View>
        </View>
      </View>
    </ScreenX>
  )
}

const $photoContainer: ViewStyle = {
  zIndex: 1,
  flexDirection: 'column',
  flex: 1,
  justifyContent: 'flex-start',
  paddingTop: normalize(60),
}

const $buttons: ViewStyle = {
  flex: 1,
  justifyContent: 'flex-end',
  paddingBottom: spacing.lg,
}

const $container: ViewStyle = {
  flex: 1,
  paddingHorizontal: spacing.md,
  backgroundColor: '#AFAFAF',
  borderRadius: 8
}

const $photo: ViewStyle = {
  alignSelf: 'center',
  marginTop: normalize(-70)
}

const $scanner: ViewStyle = {
  alignSelf: 'center',
};

const $title: TextStyle = {
  ...$screenTitle,
  color: palette.white,
  paddingTop: spacing.xs,
  paddingBottom: spacing.lg,
  fontSize: normalize(40)
}

const $inputs: ViewStyle = {
  flex: 1,
  justifyContent: "center",
  paddingBottom: spacing.lg
}

export const $orText: TextStyle = {
  textAlign: 'center',
  paddingTop: spacing.md,
  fontSize: normalize(14),
}


const $error: TextStyle = {
  flexDirection: 'row',
  textAlign: 'center',
  justifyContent: 'center',
  height: 20,
  color: palette.danger,
}

