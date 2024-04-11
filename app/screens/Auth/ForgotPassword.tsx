import React, {useState} from 'react';
import {TextInput, Alert, Text, View, TextStyle, ViewStyle, Dimensions} from 'react-native';
import auth from "@react-native-firebase/auth";
import {Screen} from "../../components/Screen/Screen";
import {useTranslation} from "react-i18next";
import {Button} from "../../components";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {
    $bottomButton,
    $screenWithPadding,
    $textCenter,
    $textSmallWhite,
    $textWhite,
    alignSelfCenter$
} from "../../shared/styles";
import {spacing} from "../../theme";
import {ImageSvg} from "../../assets";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {goBack, navigate} from "../../navigators";
import {SCREENS} from "../index";
import {useStore} from "../../store/app.store";


const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const {t} = useTranslation();
    const {emailError} = useStore();
    const {isKeyboardOpen} = useKeyboardListener();
    const handleResetPassword = () => {
        if (email) {
            auth()
                .sendPasswordResetEmail(email)
                .then(() => {
                    Alert.alert(t('resetPasswordSent'),
                        t('checkYouEmail'), [{}, {text: 'OK', onPress: () => goBack()}]);
                })
                .catch((error) => {
                    Alert.alert('Password Reset Failed', error.message);
                });
        } else {
            Alert.alert('Email Required', 'Please enter your email address.');
        }
    };

    return (
        <Screen style={$screenWithPadding}>
            <Text style={[$subTitle]}>{t('pleaseEnterTheEmailYouUseToSignIn')}</Text>
            {!isKeyboardOpen && <View style={[alignSelfCenter$, {paddingTop: spacing.xl}]}>
                <ImageSvg.ExclamationMark/>
            </View>}
            <View style={[$screenWithPadding]}>
                <EmailInput error={emailError} value={email} setValue={setEmail}/>
            </View>
            {!isKeyboardOpen && <View style={[$bottomButton, {flex: 1}]}>
                <Button disabled={!email}
                        onPress={handleResetPassword}
                        title={'ok'}/>
            </View>}
        </Screen>
    );
};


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

export default ForgotPassword;
