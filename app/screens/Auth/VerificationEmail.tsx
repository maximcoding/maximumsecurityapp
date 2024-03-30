import {Alert, Dimensions, Text, TextStyle, View, ViewStyle} from "react-native";
import {
    $screenWithPadding,
    $textCenter,
    $textSmallWhite,
    $textWhite, alignSelfCenter$
} from "../../shared/styles";
import {useTranslation} from "react-i18next";
import {spacing} from "../../theme";
import React, {useEffect} from "react";
import {ImageSvg} from "../../assets";
import {navigate} from "../../navigators";
import {SCREENS} from "../index";
import {useStore} from "../../store/app.store";
import {UserProfile} from "../../types/userProfile";
import {useAuthService} from "../../services/auth.service";
import {VerificationMessage} from "../../types/error";
import {Screen} from "../../components/Screen/Screen";
import {useIsFirstTimeOpen} from "../../hooks/useIsFirstTimeOpen";


export const VerificationEmail = () => {

    const {t} = useTranslation();
    const {isFirstTimeOpen} = useIsFirstTimeOpen();
    const {
        sendEmailVerification,
        checkEmailVerification,
    } = useAuthService();
    const {
        createUser, uid, userProfile, authUser,
        setIsLoading,
        setIsAuthenticated,
    } = useStore(state => state);


    const onSuccess = () => {
        createUser(uid, {...userProfile, emailVerified: true} as UserProfile);
        const {phone, phoneVerified} = userProfile
        if (!phoneVerified) {
            navigate(SCREENS.VerificationCode, {phone});
        } else if (isFirstTimeOpen) {
            navigate(SCREENS.SignupSuccess);
        } else {
            setIsAuthenticated(true);
        }

    }

    const checkEmail = () => {
        const timeout = setInterval(async () => {
            const verified = await checkEmailVerification();
            if (verified) {
                setIsLoading(false);
                clearInterval(timeout);
                onSuccess();
            }
        }, 2000);
    }

    const sendEmail = async (authUser) => {
        try {
            const res = await sendEmailVerification(authUser);
            console.log('sendEmailVerification result', res);
            Alert.alert(t(VerificationMessage.EmailSent), authUser.email);
        } catch (error) {
            Alert.alert(t(VerificationMessage.EmailSentFailed), error.message);
        }
    }

    useEffect(() => {
        if (authUser?.emailVerified) {
            setIsLoading(false);
            return;
        }
        if (authUser) {
            sendEmail(authUser);
            checkEmail();
        }
    }, [authUser]);


    useEffect(() => {
        setIsLoading(true);
    }, []);

    return <Screen loaderText={t('processing')} style={$screenWithPadding}>
        <Text style={[$subTitle]}>{t(VerificationMessage.PleaseVerifyEmail, {email: userProfile.email})}</Text>
        <View style={[alignSelfCenter$, {paddingTop: spacing.xl}]}>
            <ImageSvg.PhoneVerify/>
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

