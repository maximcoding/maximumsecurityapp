import React, {FC, useCallback, useEffect, useLayoutEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {useTranslation} from "react-i18next";

import {$buttonStyle, Button} from "../../components";
import {Credentials} from "../../store/auth.store";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {useStore} from "../../store/app.store";
import {
    $bottomButton,
    $screenWithPadding,
    $shadowBlack, $textGray,
    $textSmallGray
} from "../../shared/styles";
import {Row, Grid} from "react-native-easy-grid";
import {Alert, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {spacing, typography} from "../../theme";
import {palette} from "../../theme";
import {$textInput} from "../../components/TextInput/styles";
import {isRTL} from "../../i18n";
import {ImageSvg} from "../../assets";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {useAndroidToast} from "../../hooks/useAndroidToast";
import {useFocusEffect} from "@react-navigation/native";
import {Loader} from "../../components/Loader";
import {navigate} from "../../navigators";
import {NAVIGATIONS, SCREENS} from "../index";
import {UserProfile} from "../../types/userProfile";
import {useIsFirstTimeOpen} from "../../hooks/useIsFirstTimeOpen";
//
import {auth} from "../../../firebase.config";
import {LoginManager, AccessToken} from 'react-native-fbsdk-next';
import {firebase} from '@react-native-firebase/auth';
import formatPhoneNumberWithCountryCode from "../../utils/formatPhoneNumber";


export const Login: FC<any> = (props) => {

    const {isKeyboardOpen} = useKeyboardListener();
    const {showToast} = useAndroidToast();
    const {t} = useTranslation();
    const {
        login,
        emailError,
        setEmailError,
        setPasswordError,
        setPhoneError,
        passwordError,
        setUserProfile,
        userSettings,
        userProfile,
        reset,
        register,
        authError,
        setIsAuthenticated,
    } = useStore();
    const {rememberLogin} = userSettings;
    const {handleSubmit} = useForm<Credentials>();
    const [password, setPassword] = useState(rememberLogin ? userProfile.password : '');
    const [email, setEmail] = useState(rememberLogin ? userProfile.email : '');
    const [isLoading, setIsLoading] = useState(false);
    const {isFirstTimeOpen} = useIsFirstTimeOpen();

    // after component did mount
    useLayoutEffect(() => {
    }, []);

    useFocusEffect(
        useCallback(() => {
            // showToast('Clearing data ..');
            reset();
        }, [])
    );


    useEffect(() => {
        setEmailError('');
        setPasswordError('');
        setPhoneError('');
        setEmail(userProfile.email);
        setPassword(userProfile.password);
    }, []);


    const onSuccess = (userProfile: UserProfile, authUser) => {
        if (userProfile.email && !authUser?.emailVerified) {
            navigate(SCREENS.VerificationEmail, {email: userProfile.email});
            return;
        }
        // if (userProfile?.phone && !userProfile.phoneVerified) {
        //     navigate(SCREENS.VerificationCode);
        //     return;
        // }
        if (isFirstTimeOpen) {
            navigate(NAVIGATIONS.OnBoarding);
        } else {
            setIsAuthenticated(true);
        }
    }

    const onLogin = async () => {
        let withEmail = {...userProfile, email};
        setUserProfile(withEmail);
        if (email && password) {
            try {
                setIsLoading(true);
                login(email, password, onSuccess);
            } catch (e) {
                Alert.alert(JSON.stringify(e));
            } finally {
                setIsLoading(false);
            }
        }
    }

    const handleGoogle = () => {
    }

    const handleFacebook = async () => {
        // Attempt login with permissions
        const result = await LoginManager.logInWithPermissions(['public_profile', 'email', 'phone']);
        if (result.isCancelled) {
            throw 'User cancelled the login process';
        }
        // Once signed in, get the users AccessToken
        const data = await AccessToken.getCurrentAccessToken();
        if (!data) {
            throw 'Something went wrong obtaining access token';
        }
        // Create a Firebase credential with the AccessToken
        const facebookCredential = auth.FacebookAuthProvider.credential(data.accessToken);
        // Sign-in the user with the credential
        const res = await auth().signInWithCredential(facebookCredential);
        // const formattedPhone = formatPhoneNumberWithCountryCode(phone, '972');
        // register(email, formattedPhone, password, cameraShot, firstName, onSuccess);
        console.log(res);
        return res;
    }

    const handleEmail = (value: string) => {
        setEmailError('');
        setEmail(value?.trim());
    }
    const handlePassword = (value: string) => {
        setPasswordError('');
        setPassword(value?.trim());
    }
    const handleForgotPassword = () => {
        navigate(SCREENS.ForgotPassword);
    }

    if (isLoading) {
        return <Loader/>
    }

    return (<Grid style={$screenWithPadding}>
        <Row size={2} style={styles.login}>
            <EmailInput error={emailError} value={email} setValue={handleEmail}/>
            <PasswordInput placeholder={'password'}
                           autoComplete={'current-password'}
                           value={password} setValue={handlePassword} error={passwordError}/>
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
        </Row>
        <Row size={1} style={[styles.orContainer, isKeyboardOpen && {opacity: 0}]}>
            <Text style={styles.orText}>{t('or')}</Text>
        </Row>
        <Row size={1} style={[styles.center]}>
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
        </Row>
        <View style={[$bottomButton, isKeyboardOpen && {bottom: 40}]}>
            <Button disabled={!email || !password} style={$buttonStyle} title={'signUp'}
                    onPress={handleSubmit(onLogin)}/>
        </View>
    </Grid>);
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
