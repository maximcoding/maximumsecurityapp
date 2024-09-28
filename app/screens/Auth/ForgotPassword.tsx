import React, {useState} from 'react';
import {
    TextInput,
    Alert,
    Text,
    View,
    TextStyle,
    ViewStyle,
    Dimensions,
    SafeAreaView,
    KeyboardAvoidingView, Platform, StyleSheet
} from 'react-native';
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
import {useStore} from "../../store/app.store";
import {ScrollView} from "react-native-gesture-handler";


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

    return (<SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : null}
                style={styles.container}
            >
                <ScrollView contentContainerStyle={styles.scrollContainer}>
                    <Text style={styles.subTitle}>{t('pleaseEnterTheEmailYouUseToSignIn')}</Text>
                    {!isKeyboardOpen && <View style={[alignSelfCenter$, {paddingTop: spacing.xl}]}>
                        <ImageSvg.ExclamationMark/>
                    </View>}
                    <View style={[$screenWithPadding]}>
                        <EmailInput error={emailError} value={email} setValue={setEmail}/>
                        <View style={[$bottomButton, {flex: 1}]}>
                            <Button disabled={!email}
                                    onPress={handleResetPassword}
                                    title={'ok'}/>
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
