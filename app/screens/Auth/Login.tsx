import React, {FC} from "react";
import {useTranslation} from "react-i18next";

import {$buttonStyle, Button} from "../../components";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {useStore} from "../../store/app.store";
import {
    $bottomButton, $flex1, $row,
    $screenWithPadding,
    $shadowBlack, $textGray,
    $textSmallGray
} from "../../shared/styles";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {spacing} from "../../theme";
import {palette} from "../../theme";
import {$textInput} from "../../components/TextInput/styles";
import {isRTL} from "../../i18n";
import {ImageSvg} from "../../assets";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {useAndroidToast} from "../../hooks/useAndroidToast";
import {navigate} from "../../navigators";
import {SCREENS} from "../index";
import {useLogin} from "../../hooks/useLogin.tsx";


export const Login: FC<any> = (props) => {

    const {isKeyboardOpen} = useKeyboardListener();
    const {showToast} = useAndroidToast();
    const {emailError, passwordError} = useStore();

    const {t} = useTranslation();
    const {email, password, setEmail, setPassword, onLogin, handleFacebookLogin, handleGoogleLogin} = useLogin();


    const handleForgotPassword = () => {
        // Navigate to ForgotPassword screen
        navigate(SCREENS.ForgotPassword);
    };

    const handleFacebook = async () => {
        if (isKeyboardOpen) {
            return;
        }
        await handleFacebookLogin();
    }

    const handleGoogle = async () => {
        if (isKeyboardOpen) {
            return;
        }
        await handleGoogleLogin();
    }

    return (<View style={$screenWithPadding}>
        <View style={[styles.login, $flex1]}>
            <EmailInput error={emailError} value={email} setValue={setEmail}/>
            <PasswordInput placeholder={'password'}
                           autoComplete={'current-password'}
                           value={password} setValue={setPassword} error={passwordError}/>
            <View style={styles.underInput}>
                {/*{!isFirstTimeOpen && <CheckboxText title={'rememberMe'}*/}
                {/*                                   checked={userSettings.rememberLogin}*/}
                {/*                                   onPress={setRememberLogin}/>}*/}
                <View style={styles.forgotPassword}>
                    <TouchableOpacity onPress={handleForgotPassword}>
                        <Text style={$textInput}>{t('forgotPassword')}</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
        <View style={[styles.orContainer, $row, {paddingVertical: spacing.xl}, isKeyboardOpen && {opacity: 0}]}>
            <Text style={styles.orText}>{t('or')}</Text>
        </View>
        <View style={[styles.center, $row]}>
            <TouchableOpacity
                style={[styles.socialIcons, isKeyboardOpen && {opacity: 0}]}
                onPress={handleGoogle}>
                <ImageSvg.Google height={70} width={70}></ImageSvg.Google>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.socialIcons, isKeyboardOpen && {opacity: 0}]}
                onPress={handleFacebook}>
                <ImageSvg.Facebook height={70} width={70}></ImageSvg.Facebook>
            </TouchableOpacity>
        </View>
        <View style={[$bottomButton, isKeyboardOpen && {bottom: 40}]}>
            <Button disabled={!email || !password} style={$buttonStyle} title={'login'} onPress={onLogin}/>
        </View>
    </View>);
};

const styles = StyleSheet.create({
    underInput: {
        flexDirection: 'row',
    },
    forgotPassword: {
        flex: 1,
        ...$textSmallGray,
        paddingBottom: spacing.xs,
        flexDirection: 'row',
        justifyContent: `flex-${isRTL ? 'start' : 'end'}`,
        paddingRight: spacing.xxs
    },
    center: {
        justifyContent: "center"
    },

    login: {
        flexDirection: 'column',
        paddingTop: spacing.md,
    },
    orContainer: {alignItems: 'center', justifyContent: 'center', flexDirection: 'row', width: '100%'},
    orText: {
        ...$textGray,
        paddingBottom: spacing.xxs,
        textAlign: 'center',
        width: 50,
        borderBottomWidth: 1,
        borderBottomColor: palette.gray4
    },
    socialIcons: {
        height: 60,
        width: 60,
        alignItems: 'center',
        justifyContent: 'flex-end',
        ...$shadowBlack,
        borderRadius: 70,
        marginHorizontal: spacing.md,
    }
})
