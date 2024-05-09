import React, {FC, useState} from "react"
import {SCREENS} from "../../index";
import {HubStackScreenProps, HubStackScreenList} from "../../../navigators";
import {Button, TextInput} from "../../../components";
import {useTranslation} from "react-i18next";
import {Alert, Text, TextStyle, View, ViewStyle} from "react-native";
import {palette} from "../../../theme";
import {spacing} from "../../../theme";
import {useStore} from "../../../store/app.store";
import {RouteProp} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {onNavigationLeave} from "../../../hooks/onNavigationLeave";
import {createExpirationTime} from "../../../utils/expirationTime";
import {HubUnit} from "../../../store/devices.store";
import {UserRole} from "../../../types";
import useKeyboardListener from "../../../hooks/useKeyboardListener";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {Spinner} from "../../../components/Spinner";
import {ValidationMessage} from "../../../types/error";
import {Loader} from "../../../components/Loader";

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
    const {registerHubDevice, checkHubDeviceExist} = useStore();
    const hubIdRegex = /^\d{15}/;
    const [hubName, setHubName] = useState<string>('');
    const [code, setCode] = useState<string>('');
    const [hubId, setHubId] = useState<string>('');
    const [isEditable] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [isValid, setIsValid] = useState(true);
    const [error, setError] = useState<ValidationMessage | string>();


    const handleHubNameChange = (value: string) => {
        setHubName(value);
    }

    const handlePasscodeChange = (value: string) => {
        setCode(value?.trim())
    }

    const handleIdChange = (value: string) => {
        setIsValid(true); //TODO add in production hubIdRegex.test(value)
        setHubId(value?.trim());
    }

    const onCancelPress = () => {
        setHubId('');
        setCode('');
        setHubName('');
    }

    onNavigationLeave(() => {
        onCancelPress();
    });

    const onScan = (value?: string) => {
        setTimeout(() => {
            handleIdChange(value?.slice(0, 15));
        }, 200);
    }

    const handleOnPressContinue = async () => {
        setIsLoading(true);
        if (!isValid) {
            setError(t(ValidationMessage.InvalidSerialNumber))
            setIsLoading(false);
            return;
        }
        setIsKeyboardOpen(false);
        const deviceId = hubId;
        let exist = await checkHubDeviceExist(deviceId);
        if (exist) {
            setError(t(ValidationMessage.DeviceAlreadyExist));
            setIsLoading(false);
            return;
        }
        const userHub: HubUnit = {
            code: parseInt(code),
            expirationTime: createExpirationTime(),
            role: UserRole.Technician,
        }
        const deviceName = hubName;
        try {
            setIsLoading(true);
            const res = await registerHubDevice(deviceId, userHub, deviceName, () => onSuccess(deviceId, deviceName))
        } catch (e) {
            Alert.alert(t(e.code), e.message);
            setError(t(e.code));
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <ScanScreen headerTitle={'pleaseAddYourHub'}
                    showScanner={!isKeyboardOpen}
                    isHub={true}
                    onScan={value => onScan(value)}>

            <View style={$inputs}>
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
                <Text style={$error}>{error}</Text>
            </View>
            <View style={$scanButtons}>
                <Button disabled={isLoading}
                        onPress={handleOnPressContinue} title={'continue'}/>
            </View>
            {isLoading && <Loader/>}
        </ScanScreen>
    )
}
const $input: TextStyle = {
    color: palette.white
};

const $scanButtons: ViewStyle = {
    flex: 1,
    justifyContent: 'flex-end',
    bottom: 20
}

const $inputs: ViewStyle = {
    justifyContent: "center",
    marginHorizontal: spacing.md,
}

const $error: TextStyle = {
    flexDirection: 'row',
    textAlign: 'center',
    justifyContent: 'center',
    minHeight: 45,
    color: palette.orange,
}

