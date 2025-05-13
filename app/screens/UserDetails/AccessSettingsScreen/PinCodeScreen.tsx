import React, {useCallback, useState} from 'react';
import {StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle} from 'react-native';
import {palette} from "../../../theme";
import {PhoneDial} from "../../../components/PhoneDial/PhoneDial";
import {useTranslation} from "react-i18next";
import {Screen} from "../../../components/Screen/Screen";
import {
    $pageTitle,
    $screenCenter,
    $textError,
    $titleStyle
} from "../../../shared/styles";
import {HubStackScreenList, HubStackScreenProps, navigate} from "../../../navigators";
import {SCREENS} from "../../index";
import {useStore} from "../../../store/app.store";
import {HubUnit} from "../../../store/devices.store";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {spacing} from "../../../theme";
import {onNavigationLeave} from "../../../hooks/onNavigationLeave";
import {RouteProp} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {ValidationMessage} from "../../../types/error";
import {useApiService} from "../../../services/api.service.ts";
import debounce from "../../../utils/debounce.ts";


export enum PicCodeMode {
    enter = 'enter', // The user must enter a PIN code to access the app or feature.
    set = 'set', // The user can set up a new PIN code.
    locked = 'locked', // The user is locked out of the app or feature until they enter the correct PIN code.
    update = 'update' //  The user can update their PIN code.
}

export interface PinCodeScreenParams {
    hubId: string;
    code?: number;
    mode: PicCodeMode;
}

interface PinCodeParamsRoute extends RouteProp<HubStackScreenList, SCREENS.PinCode> {
    params: PinCodeScreenParams | any
}

interface PinCodeScreenProps extends HubStackScreenProps<SCREENS.PinCode> {
    navigation: NativeStackNavigationProp<HubStackScreenList, SCREENS.PinCode>,
    route: PinCodeParamsRoute;
}


const MAX_ATTEMPTS = 3;

export const PinCodeScreen = (props?: any) => {

    const {mode, hubId}: PinCodeScreenParams = props?.route?.params;
    const {t} = useTranslation();
    const {
        hubs,
        getHubDevice,
        updateHubDevice,
        setAttempts,
        deleteAttempts,
        lockHubDevice,
        error,
        setError,
    } = useStore(state => state);
    const [userDevice, setUserDevice] = useState<HubUnit | null>(null);
    const [isValid, setIsValid] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [pinCode, setPinCode] = useState<any>();

    const {checkUserCode} = useApiService()

    const handleAttempt = async () => {
        if (hubs[hubId]) {
            let attempts = hubs[hubId].attempts;
            if (attempts == null) {
                attempts = 0;
            }
            attempts = attempts + 1;
            const userDevice = {...hubs[hubId], attempts: attempts};
            setUserDevice(userDevice);
            setAttempts(hubId, userDevice);
            if (attempts === MAX_ATTEMPTS) {
                if (userDevice) {
                    userDevice.isLocked = true;
                    delete userDevice.attempts;
                    await lockHubDevice(hubId, userDevice);
                    setError({message: ValidationMessage.DeviceLocked});
                    setIsValid(false);
                    setIsSubmitted(true);
                }
            }
        }
    };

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
            const call = async () => {
                const valid = await checkUserCode(hubId, parseInt(value));
                setIsValid(valid);
                setIsSubmitted(isSubmitted);
                const code = parseInt(value);
                switch (mode) {
                    case PicCodeMode.set:
                        break;
                    case PicCodeMode.update:
                        if (userDevice && valid) {
                            const updatedObj: HubUnit = {...userDevice, code};
                            await updateHubDevice(hubId, updatedObj);
                        }
                        break;
                    case PicCodeMode.enter:
                    default:
                        setIsValid(valid);
                        if (valid) {
                            if (userDevice) {
                                deleteAttempts(hubId, userDevice);
                            }
                        } else {
                            await handleAttempt();
                            setTimeout(() => {
                                handleOnClear();
                            }, 1000)
                        }
                }
            }
            debounce(call(), 300);
        }
    };

    const init = useCallback(() => {
        setIsValid(false);
        setIsSubmitted(false);
        if (hubId) {
            getHubDevice(hubId)
                .then((device: HubUnit) => {
                    setUserDevice(device)
                    if (device.isLocked) {
                        setError({message: ValidationMessage.DeviceLocked});
                    }
                }).catch(err => console.log('getHubDevice', err));
        }
    }, []);

    //clean
    onNavigationLeave(() => {
        handleOnClear();
    })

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

    const renderError = () => error && <Text style={$textError}>{t(error)}</Text>;

    const renderTitle = () => !error && <ListItemTitle style={titleStyle()} title={t(mode)}/>;

    const renderForgotPin = () => hubId && <Text style={$pinHelperLink}>{t('forgotPin')}</Text>;

    const renderHaveNoPin = () => !hubId && <Text style={$pinHelperLink}>{t('haveNoPin')}</Text>;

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
    ...$pageTitle,
    color: palette.gray2
}
const styles = StyleSheet.create({
    initState: {
        ...$titleStyle,
        color: palette.gray2
    },
    validState: {
        ...$titleStyle,
    },
    invalidState: {
        ...$titleStyle,
        color: palette.orange
    },
});


export const $pinCodeScreen: ViewStyle = {
    backgroundColor: palette.black,
    width: '100%',
    position: 'absolute',
    alignSelf: 'center',
    justifyContent: 'center',
}
