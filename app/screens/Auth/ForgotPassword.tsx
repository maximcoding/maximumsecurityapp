import React, {useLayoutEffect, useState} from 'react';
import {
    Alert,
    Text,
    View,
    SafeAreaView,
    KeyboardAvoidingView, Platform, StyleSheet, TouchableOpacity
} from 'react-native';
import auth from "@react-native-firebase/auth";
import {useTranslation} from "react-i18next";
import {Button, IconSvg} from "../../components";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {
    $bottomButton,
    $screenWithPadding,
    $textSmallWhite,
    alignSelfCenter$
} from "../../shared/styles";
import {palette, spacing} from "../../theme";
import {IconName, ImageSvg} from "../../assets";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {goBack} from "../../navigators";
import {useStore} from "../../store/app.store";
import {ScrollView} from "react-native-gesture-handler";
import {UserRole} from "../../types";


const ForgotPassword = ({navigation, route}) => {

    const {emailError, userProfile} = useStore();
    const isChangePassword = route.params?.isChangePassword;
    const [email, setEmail] = useState(userProfile?.email);
    const {t} = useTranslation();
    const {isKeyboardOpen} = useKeyboardListener();

    const handleResetPassword = () => {
        if (email) {
            auth()
                .sendPasswordResetEmail(email)
                .then(() => {
                    Alert.alert(t('resetPasswordSent'),
                        t('checkYouEmail'), [{}, {text: t('ok'), onPress: () => goBack()}]);
                })
                .catch((error) => {
                    Alert.alert(t('messages.error.passwordResetFailed'), error.message);
                });
        } else {
            Alert.alert(t('messages.validation.emailIsRequired'), t('messages.validation.enterYourEmailAddress'));
        }
    };

    return (<SafeAreaView style={styles.container}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.container}>
                <ScrollView contentContainerStyle={styles.scrollContainer}>
                    <Text style={styles.subTitle}>{t(isChangePassword ? 'resetPasswordLinkWillBeSendToTheFollowEmailAddress' : 'pleaseEnterTheEmailYouUseToSignIn')}</Text>
                    {!isKeyboardOpen && <View style={[alignSelfCenter$, {paddingTop: spacing.xl}]}>
                        <ImageSvg.ExclamationMark/>
                    </View>}
                    <View style={[$screenWithPadding]}>
                        <EmailInput
                            disabled={!!userProfile?.email}
                            error={emailError} value={email} setValue={setEmail}/>
                        <View style={[$bottomButton, {flex: 1}]}>
                            {isChangePassword && <Text style={styles.subTitle}>{t('pleaseCheckTheEmailAddress')}</Text>}
                            <Button disabled={!email} onPress={handleResetPassword} title={'ok'}/>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    subTitle: {
        alignSelf: 'center',
        paddingHorizontal: spacing.lg,
        letterSpacing: 0.5,
        ...$textSmallWhite,
        paddingVertical: spacing.md
    }
});


export default ForgotPassword;
