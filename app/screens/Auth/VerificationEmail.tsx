import {Alert, Dimensions, Text, TextStyle, View, ViewStyle} from "react-native";
import {
    $bottomButton,
    $screenWithPadding,
    $textCenter,
    $textSmallWhite,
    $textWhite, alignSelfCenter$
} from "../../shared/styles";
import {useTranslation} from "react-i18next";
import {spacing} from "../../theme";
import React, {useEffect, useState} from "react";
import {ImageSvg} from "../../assets";
import {navigate} from "../../navigators";
import {SCREENS} from "../index";
import {useStore} from "../../store/app.store";
import {useAuthService} from "../../services/auth.service";
import {VerificationMessage} from "../../types/error";
import {Screen} from "../../components/Screen/Screen";
import {useIsFirstTimeOpen} from "../../hooks/useIsFirstTimeOpen";
import {auth} from "../../../firebase.config";
import CountdownTimer from "../../components/Countdown/Countdown";
import {Button} from "../../components";


export const VerificationEmail = () => {

    const {t} = useTranslation();
    const {isFirstTimeOpen} = useIsFirstTimeOpen();
    const {
        sendEmailVerification,
        checkEmailVerification,
    } = useAuthService();
    const {
        uid,
        userProfile,
        setAuthUser,
        authUser,
        setIsAuthenticated,
        updateUser,
    } = useStore();


    const onSuccess = () => {
        const profile = {
            ...userProfile,
            emailVerified: authUser.emailVerified,
            email: authUser.email
        };
        updateUser(uid, profile);
        const {phone, phoneVerified} = profile;
        if (phone && !phoneVerified) {
            console.log('phonephone', phone);
            navigate(SCREENS.VerificationCode, {phone});
        } else if (isFirstTimeOpen) {
            navigate(SCREENS.SignupSuccess);
        } else {
            setIsAuthenticated(true);
        }
    }

    const checkEmail = () => {
        try {
            let intervalId = null
            intervalId = setInterval(() => {
                const verified = checkEmailVerification();
                setAuthUser(auth().currentUser);
                if (verified) {
                    clearInterval(intervalId);
                }
            }, 5000);
            return () => clearInterval(intervalId);
        } catch (e) {
        }
    }


    useEffect(() => {
        checkEmail();
    }, [authUser]);


    useEffect(() => {
        if (authUser?.emailVerified && userProfile && !userProfile?.emailVerified) {
            onSuccess();
        }
    }, [authUser, userProfile]);


    const [showResend, setShowResend] = useState(false);
    const onTimeout = () => {
        if (authUser?.emailVerified) {
            onSuccess();
        }
        setShowResend(true);
    }

    const onRetryPress = () => {
        if (userProfile) {
            setShowResend(false);
            sendEmailVerification(userProfile.email);
        }
    }

    return <Screen style={$screenWithPadding}>
        <Text style={[$subTitle]}>{t(VerificationMessage.PleaseVerifyEmail, {email: userProfile.email})}</Text>
        <View style={[alignSelfCenter$, {paddingTop: spacing.xl}]}>
            <ImageSvg.ExclamationMark/>
        </View>
        <Text style={[$subTitle]}>{t('checkYouEmail')}</Text>
        <View style={[$bottomButton, {flex: 1}]}>
            {!showResend && <CountdownTimer initialSeconds={90} onTimeout={onTimeout}/>}
            {showResend && <Button onPress={onRetryPress} title={t('retry')}></Button>}
        </View>
    </Screen>
}

const $subTitle: TextStyle[] = [
    $textWhite,
    $textCenter, {
        alignSelf: 'center',
        width: 230,
        letterSpacing: 0.5,
        paddingVertical: spacing.lg
    }];

const $input: TextStyle[] = [$textWhite, {
    borderBottomWidth: 2,
    width: Dimensions.get('window').width / 10,
    marginHorizontal: spacing.xs,
    fontSize: 30,
    textAlign: 'center',
}];

