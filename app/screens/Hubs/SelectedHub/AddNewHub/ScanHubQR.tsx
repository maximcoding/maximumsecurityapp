import React, {FC, useState} from "react"
import {SCREENS} from "../../../index";
import {HubNavigatorParamList, HubNavigatorProps} from "../../../../navigators";
import {Button, ScreenX, TextInput} from "../../../../components";
import {$headerTitle, $textCenter, $textWhite} from "../../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {palette} from "../../../../theme";
import {spacing} from "../../../../theme";
import {ErrorType, useStore} from "../../../../store";
import {RouteProp} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {onNavigationLeave} from "../../../../hooks/onNavigationLeave";
import {createExpirationTime} from "../../../../utils/expirationTime";
import {UserHub} from "../../../../store/hubs.store";
import {UserRole} from "../../../../types";
import {ImageSvg} from "../../../../assets";
import {HeaderTitle} from "../../../../components/Titles/HeaderTitle";
import {normalize} from "@rneui/themed";
import {Avatar} from "../../../../components/Avatar/Avatar";
import useKeyboardListener from "../../../../hooks/useKeyboardListener";

export interface ScanDeviceRouteParams {
  code?: string;
}

interface ScanDeviceRoute extends RouteProp<HubNavigatorParamList, SCREENS.ScanHubQR> {
  params?: ScanDeviceRouteParams | any
}

interface ScanDeviceScreenProps extends HubNavigatorProps<SCREENS.ScanHubQR> {
  navigation: NativeStackNavigationProp<HubNavigatorParamList, SCREENS.ScanHubQR>,
  route: ScanDeviceRoute;
  onSuccess: (deviceName: string) => void;
}

export const ScanHubQR: FC<ScanDeviceScreenProps> = (props?: ScanDeviceScreenProps) => {

  const {route, onSuccess} = props;
  const {setIsKeyboardOpen} = useKeyboardListener();
  const {t} = useTranslation();
  const {registerUserHub, checkUserHubExist, error, setError} = useStore();
  const [hubId, sethubId] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [imei, setIMEI] = useState<string>('');
  const [isEditable] = useState(true);

  const ishubIdValid = () => {
    if (hubId === '') {
      setError({code: ErrorType.IsEmptyValidation})
      return false;
    }
    return true;
  }

  const handlehubIdChange = (value: string) => {
    if (value && error) {
      setError('')
    }
    sethubId(value?.trim());
  }

  const handlePasscodeChange = (value: string) => {
    if (value && error) {
      setError('')
    }
    setCode(value?.trim())
  }

  const handleIMEIChange = (value: string) => {
    if (value && error) {
      setError('')
    }
    setIMEI(value?.trim())
  }

  const handleOnPressContinue = async () => {
    if (ishubIdValid()) {
      setIsKeyboardOpen(false);
      const userHub: UserHub = {
        code: parseInt(code),
        expirationTime: createExpirationTime(),
        role: UserRole.Technician,
      }
      const exist = await checkUserHubExist(hubId);
      if (exist) {
        setError({code: ErrorType.AlreadyExistValidation});
        return;
      }
      try {
        await registerUserHub(hubId, userHub);
        onSuccess(hubId);
      } catch (e) {
      }
    }
  };

  const onCancelPress = () => {
    sethubId('');
    setError('')
  }

  onNavigationLeave(() => {
    onCancelPress();
  });

  return (
    <ScreenX preset={'scroll'}>
      <View style={$photoContainer}>
        <View style={$container}>
          <Avatar style={$photo} hideCircle={true}/>
          <View style={$title}>
            <HeaderTitle title={t('pleaseAddYourHub')}/>
          </View>
          <TouchableOpacity style={$scanner}>
            <ImageSvg.HubScan/>
          </TouchableOpacity>

          <View style={$inputs}>

            {/*<Text style={$orText}>{t('or')}</Text>*/}

            <TextInput
              clearButtonMode={"always"}
              letterSpacing={1}
              autoCorrect={false}
              editable={isEditable}
              style={{color: palette.white}}
              selectTextOnFocus={false}
              value={hubId}
              placeholderTextColor={palette.white}
              placeholder={'enterHubName'}
              onChange={handlehubIdChange}/>
            <TextInput
              clearButtonMode={"always"}
              letterSpacing={1}
              style={{color: palette.white}}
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
              style={{color: palette.white}}
              selectTextOnFocus={false}
              value={imei}
              placeholderTextColor={palette.white}
              placeholder={'enterIMEI'}
              onChange={handleIMEIChange}/>
          </View>
          <Text style={$error}>{t(error)}</Text>
          <View style={$buttons}>
            <Button onPress={handleOnPressContinue} title={'continue'}/>
          </View>
        </View>
      </View>
    </ScreenX>
  )
}

const $photoContainer: ViewStyle = {
  flexDirection: 'column',
  flex: 1,
  height: '100%',
  paddingHorizontal: spacing.xs,
  justifyContent: 'flex-start',
}

const $buttons: ViewStyle = {
  flex: 1,
  justifyContent: 'flex-end',
  paddingBottom: spacing.lg,
}

const $container: ViewStyle = {
  flex: 1,
  paddingHorizontal: spacing.lg,
  backgroundColor: '#404447',
  borderRadius: 8
}

const $photo: ViewStyle = {
  marginVertical: spacing.sm,
  // transform: [{translateX: 0}, {translateY: -40}],
  alignSelf: 'center',
  height: 72,
  width: 72
}

const $scanner: ViewStyle = {
  alignSelf: 'center',
};

const $title: TextStyle = {
  ...$headerTitle,
  color: palette.white,
  paddingTop: spacing.xs,
  paddingBottom: spacing.lg,
  fontSize: normalize(40)
}

const $inputs: ViewStyle = {
  // flex: 1,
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

