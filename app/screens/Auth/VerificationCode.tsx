import {Alert, Dimensions, Text, TextInput, TextStyle, View, ViewStyle} from "react-native";
import {
    $bottomButton,
    $screenWithPadding,
    $textCenter,
    $textSmallWhite,
    $textWhite, alignSelfCenter$
} from "../../shared/styles";
import {useTranslation} from "react-i18next";
import {palette, spacing} from "../../theme";
import React, {useEffect, useRef, useState} from "react";
import {ImageSvg} from "../../assets";
import {goBack, navigate} from "../../navigators";
import {NAVIGATIONS, SCREENS, USER_MENU_SCREENS} from "../index";
import {useStore} from "../../store/app.store";
import {useAuthService} from "../../services/auth.service";
import {VerificationMessage} from "../../types/error";
import {Screen} from "../../components/Screen/Screen";
import {useIsFirstTimeOpen} from "../../hooks/useIsFirstTimeOpen";
import {useAndroidToast} from "../../hooks/useAndroidToast";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import CountdownTimer from "../../components/Countdown/Countdown";
import {Button} from "../../components";
import {auth} from "../../../firebase.config";
import {confirmationKey, cacheStorage} from "../../storage.ts";


export const VerificationCode = ({route}) => {

    const isPreferences = route.params.isPreferences;

    const {
        userProfile,
        isLoading,
        setIsLoading,
        setAuthUser,
        updateUser
    } = useStore();

    const {sendVerificationCode} = useAuthService();

    const {isKeyboardOpen} = useKeyboardListener();
    const {t} = useTranslation();
    const {showToast} = useAndroidToast();
    const [showResend, setShowResend] = useState(false);
    const [initializing, setInitializing] = useState(true);
    const [user, setUser] = useState<any>();
    const [confirm, setConfirm] = useState(null);
    const [confirmation, setConfirmation] = useState(null);
    const [isVerified, setIsVerified] = useState(userProfile.phoneVerified);

    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);
    const inputRef4 = useRef(null);
    const inputRef5 = useRef(null);
    const inputRef6 = useRef(null);

    const [digit1, setDigit1] = useState(null);
    const [digit2, setDigit2] = useState(null);
    const [digit3, setDigit3] = useState(null);
    const [digit4, setDigit4] = useState(null);
    const [digit5, setDigit5] = useState(null);
    const [digit6, setDigit6] = useState(null);

    const focusInput = (value, inputRef) => {
        if (value) {
            if (inputRef.current) {
                inputRef.current.focus();
            }
        }
    }
    const isNumeric = (text) => {
        return /^\d$/.test(text);
    }
    const handleDigit1 = (text) => {
        if (isNumeric(text)) {
            setDigit1(text)
            focusInput(text, inputRef2)
        }
    }
    const handleDigit2 = (text) => {
        if (isNumeric(text)) {
            setDigit2(text)
            focusInput(text, inputRef3)
        }
    }
    const handleDigit3 = (text) => {
        if (isNumeric(text)) {
            setDigit3(text)
            focusInput(text, inputRef4)
        }
    }
    const handleDigit4 = (text) => {
        if (isNumeric(text)) {
            setDigit4(text)
            focusInput(text, inputRef5)
        }
    }
    const handleDigit5 = (text) => {
        if (isNumeric(text)) {
            setDigit5(text)
            focusInput(text, inputRef6)
        }
    }
    const handleDigit6 = (text) => {
        if (isNumeric(text)) {
            setDigit6(text)
        }
    }

    const getCode = () => {
        let arr = [digit1, digit2, digit3, digit4, digit5, digit6];
        return arr.join('');
    }

    const [hasCode, setHasCode] = useState(null);
    const resetState = () => {
        setDigit1(null)
        setDigit2(null)
        setDigit3(null)
        setDigit4(null)
        setDigit5(null)
        setDigit6(null)
    }
    const borderColorStyle = (value: string) => ({
        borderBottomColor: value != null ? palette.white : palette.gray2
    })

    const opacity = {opacity: isLoading ? 0.1 : 1};

    const onContinue = () => {
        if (isPreferences && isVerified) {
            navigate(USER_MENU_SCREENS.AccountSettings);
            return;
        }
    }
    const onSuccess = () => {
        setIsLoading(false);
        showToast(t(VerificationMessage.PhoneVerified));
        onContinue();
    }

    const onVerifyLater = () => {
        navigate(SCREENS.SignupSuccess);
    }

    const verifyCode = async () => {
        const obj = await cacheStorage.getString(confirmationKey);
        if (obj) {
            try {
                const confirm = confirmation || obj;
                setIsLoading(true);
                const credential = auth.PhoneAuthProvider.credential(confirm.verificationId, getCode());
                let userData = await auth().currentUser.linkWithCredential(credential);
                setAuthUser(userData.user);
                setUser(userData?.user);
                setIsVerified(true);
                updateUser(userData.user.uid, {...userProfile, phoneVerified: true});
            } catch (error) {
                if (error.code == 'auth/invalid-verification-code') {
                    Alert.alert(t('Invalid code.'))
                } else {
                    console.log('invalid verification code', error.code);
                    onSuccess();
                }
            } finally {
                setIsLoading(false);
            }
        }
    }
    const handleOkPress = async () => {
        if (!hasCode && showResend) {
            await resendCode();
        } else {
            verifyCode();
        }
    }
    const resendCode = async () => {
        try {
            let confirmation = null;
            try {
                confirmation = await sendVerificationCode(userProfile?.phone);
            } catch (e) {
                Alert.alert(t(VerificationMessage.CodeSentFailed), e.message);
            }
            setConfirm(confirmation);
            await cacheStorage.set(confirmationKey, JSON.stringify(confirmation));
            setConfirmation(confirmation);
        } catch (e) {
            Alert.alert(t(VerificationMessage.CodeSentFailed));
        }
    }
    const onTimeout = () => {
        setIsLoading(false);
        setShowResend(true);
    }


    function onAuthStateChanged(user) {
        setUser(user);
        if (initializing) setInitializing(false);
    }

    useEffect(() => {
        const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
        return subscriber;
    }, []);

    useEffect(() => {
        if (isVerified) {
            onSuccess();
        }
    }, [isVerified]);
    useEffect(() => {
        resetState();
        if (inputRef1.current) {
            inputRef1.current.focus();
        }
    }, []);
    useEffect(() => { // first time
        if (userProfile.phone && !isLoading) {
            resendCode();
        }
    }, [userProfile.phone]);
    useEffect(() => {
        const code = getCode();
        setHasCode(code?.length === 6);
    }, [digit1, digit2, digit3, digit4, digit4, digit5, digit6]);

    if (initializing) return null;

    return <Screen loaderText={t('processing')} style={$screenWithPadding}>
        <View>
            <Text style={[$subTitle, opacity]}>{t('pleaseEnterTheSmsCode')}</Text>
            <View style={[$code, opacity]}>
                <TextInput
                    editable={!isLoading}
                    ref={inputRef1}
                    keyboardType={'numeric'}
                    maxLength={1}
                    onChangeText={handleDigit1}
                    style={[$input, borderColorStyle(digit1)]}/>
                <TextInput
                    editable={!isLoading}
                    ref={inputRef2}
                    keyboardType={'numeric'}
                    maxLength={1}
                    onChangeText={handleDigit2}
                    style={[$input, borderColorStyle(digit2)]}/>
                <TextInput
                    editable={!isLoading}
                    ref={inputRef3}
                    keyboardType={'numeric'}
                    maxLength={1}
                    onChangeText={handleDigit3}
                    style={[$input, borderColorStyle(digit3)]}/>
                <TextInput
                    editable={!isLoading}
                    ref={inputRef4}
                    keyboardType={'numeric'}
                    maxLength={1}
                    onChangeText={handleDigit4}
                    style={[$input, borderColorStyle(digit4)]}/>

                <TextInput
                    editable={!isLoading}
                    ref={inputRef5}
                    keyboardType={'numeric'}
                    maxLength={1}
                    onChangeText={handleDigit5}
                    style={[$input, borderColorStyle(digit5)]}/>

                <TextInput
                    editable={!isLoading}
                    keyboardType={'numeric'}
                    maxLength={1}
                    ref={inputRef6}
                    onChangeText={handleDigit6}
                    style={[$input, borderColorStyle(digit6)]}/>
            </View>
            {!isKeyboardOpen && <View style={[alignSelfCenter$, {paddingTop: spacing.xl, ...opacity}]}>
                <ImageSvg.PhoneVerify/>
            </View>}
        </View>
        <View style={[$bottomButton, {flex: 1}]}>
            {!showResend && <CountdownTimer initialSeconds={60} onTimeout={onTimeout}/>}
            {!hasCode && showResend && <Button onPress={resendCode} title={t('resendCode')}/>}
            {!isLoading && hasCode && <Button onPress={handleOkPress} title={t('ok')}/>}
            {!showResend && !hasCode && <Button title={t('verifyLater')} onPress={onVerifyLater}/>}
        </View>
    </Screen>

}

const $subTitle: TextStyle[] = [$textSmallWhite, $textCenter, {
    alignSelf: 'center',
    width: 230,
    letterSpacing: 0.5,
    paddingVertical: spacing.lg
}];
const $code: ViewStyle = {
    ...alignSelfCenter$,
    flexDirection: 'row',
};

const $input: TextStyle[] = [$textWhite, {
    borderBottomWidth: 2,
    width: Dimensions.get('window').width / 10,
    marginHorizontal: spacing.xs,
    fontSize: 30,
    textAlign: 'center',
}];

