import {Button, ScreenX} from "../../components";
import {Alert, Dimensions, Text, TextInput, TextStyle, View, ViewStyle} from "react-native";
import {
    $bottomButton,
    $headerHeight,
    $screenWithPadding,
    $textCenter,
    $textSmallWhite,
    $textWhite, alignSelfCenter$
} from "../../shared/styles";
import {useTranslation} from "react-i18next";
import {palette, spacing} from "../../theme";
import React, {useEffect, useRef, useState} from "react";
import {ImageSvg} from "../../assets";
import {navigate} from "../../navigators";
import {SCREENS} from "../index";
import {useStore} from "../../store/app.store";
import {UserProfile} from "../../types/userProfile";
import {useAuthService} from "../../services/auth.service";
import {VerificationMessage} from "../../types/error";
import {Screen} from "../../components/Screen/Screen";
import {useIsFirstTimeOpen} from "../../hooks/useIsFirstTimeOpen";
import {auth} from "../../../firebase.config";
import {useAndroidToast} from "../../hooks/useAndroidToast";
import useKeyboardListener from "../../hooks/useKeyboardListener";


export const VerificationCode = () => {

    const {isKeyboardOpen} = useKeyboardListener();

    const {isFirstTimeOpen} = useIsFirstTimeOpen();
    const {showToast} = useAndroidToast();
    const {sendVerificationCode,} = useAuthService();
    const {
        createUser, uid, userProfile,
        isLoading,
        setIsLoading,
        setIsAuthenticated,
        setAuthUser
    } = useStore(state => state);
    const [confirmation, setConfirmation] = useState(null);

    const {t} = useTranslation();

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

    const isDisabled = (!digit1 || !digit2 || !digit3 || !digit4 || !digit5 || !digit6) || isLoading;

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


    async function handleVerifyCode() {
        try {
            const code = getCode();
            const credential = auth.PhoneAuthProvider.credential(confirmation.verificationId, code);
            let userData = await auth().currentUser.linkWithCredential(credential);
            setAuthUser(userData.user);
            showToast(t(VerificationMessage.PhoneVerified));
            createUser(uid, {...userProfile, phoneVerified: true} as UserProfile);
            if (isFirstTimeOpen) {
                navigate(SCREENS.SignupSuccess);
            } else {
                setIsAuthenticated(true);
            }
        } catch (error) {
            if (error.code == 'auth/invalid-verification-code') {
                Alert.alert(t('Invalid code.'))
            } else {
                Alert.alert(t('Account linking error'))
            }
        }
    }


    const sendCode = async (phone: string) => {
        try {
            setIsLoading(true);
            const confirmation = await sendVerificationCode(phone);
            setConfirmation(confirmation);
            Alert.alert(t(VerificationMessage.CodeSent));
        } catch (e) {
            Alert.alert(t(VerificationMessage.CodeSentFailed));
        }
        setIsLoading(false);
    }


    useEffect(() => {
        if (userProfile?.phoneVerified) {
            return;
        }
        if (userProfile?.phone) {
            sendCode(userProfile.phone);
        }
    }, [userProfile]);

    useEffect(() => {
        resetState();
        if (inputRef1.current) {
            inputRef1.current.focus();
        }
    }, []);

    return <Screen loaderText={t('processing')} style={$screenWithPadding}>
        <View>
            <View>
                <Text style={[$subTitle, {opacity: isLoading ? 0.1 : 1}]}>{t('pleaseEnterTheSmsCode')}</Text>
                <View style={[$code, {opacity: isLoading ? 0.1 : 1}]}>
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
                {!isKeyboardOpen &&
                    <View style={[alignSelfCenter$, {paddingTop: spacing.xl, opacity: isLoading ? 0.1 : 1}]}>
                        <ImageSvg.PhoneVerify/>
                    </View>}
            </View>
        </View>
        <View style={[$bottomButton, {flex: 1}]}>
            <Button disabled={isDisabled}
                    onPress={handleVerifyCode}
                    title={'ok'}/>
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

