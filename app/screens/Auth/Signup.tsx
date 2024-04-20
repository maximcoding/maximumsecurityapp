import React, {FC, useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {$buttonStyle, Button, ScreenX} from "../../components";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {PhoneInput} from "../../components/TextInput/PhoneInput";
import {$bottomButton, $screenWithPadding} from "../../shared/styles";
import {Alert, StyleSheet, View} from "react-native";
import {UploadAvatar} from "../../components/UploadAvatar";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {useStore} from "../../store/app.store";
import {spacing} from "../../theme";
import useCamera from "../../hooks/useCamera";
import LinearGradient from "react-native-linear-gradient";
import {navigate} from "../../navigators";
import {SCREENS} from "../index";
import {Loader} from "../../components/Loader";
import formatPhoneNumberWithCountryCode from "../../utils/formatPhoneNumber";

interface SignupScreenProps {
}

export const Signup: FC<SignupScreenProps> = () => {

    const {
        register,
        emailError,
        passwordError,
        setEmailError,
        setPasswordError,
        setError
    } = useStore(state => state);
    const {cameraShot, shotUri, openCamera} = useCamera({cameraType: 'front', mediaType: 'photo'});
    const {isKeyboardOpen} = useKeyboardListener();
    const {handleSubmit} = useForm<FormData>();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [confirmPasswordError, setConfirmPasswordError] = useState("");
    const [phoneMobileError, setPhoneMobileError] = useState("");
    const [email, setEmail] = useState("");
    const [firstName, setFirstName] = useState("");
    const [phone, setPhone] = useState("");
    const [isAuthPasswordHidden, setIsAuthPasswordHidden] = useState(true);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [attemptsCount, setAttemptsCount] = useState(0);
    const [isLoading, setIsLoading] = useState(false);

    const validateEmail = () => {
        if (email?.trim()?.length === 0) return "field can't be blank";
        // if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "must be a valid";
        return "";
    };

    const validatePassword = () => {
        if (password.length !== confirmPassword.length) return "password not match";
        if (password.length < 6) return "must be at least 6 characters";
        return "";
    };

    const validateConfirmPassword = () => {
        if (confirmPassword.length !== password.length) return "confirm password not match";
        return "";
    };

    // TODO validate phone
    const validatePhoneNumber = () => {
        if (!(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(phone))) return "phone number not valid (+972XXXYYZZ)";
        return "";
    };


    const isValidForm = () => {
        const emailErrorText = validateEmail();
        const passwordErrorText = validatePassword();
        const confirmPasswordErrorText = validateConfirmPassword();
        const phoneErrorText = validatePhoneNumber();
        setPhoneMobileError(phoneErrorText);
        setEmailError(emailErrorText);
        setPasswordError(passwordErrorText);
        setConfirmPasswordError(confirmPasswordErrorText);
        return emailErrorText.trim()
            .concat(passwordErrorText.trim())
            .concat(phone ? phoneErrorText.trim() : '')
            .concat(confirmPasswordErrorText.trim()) === ''
    }

    const handleEmailChange = (value: string) => {
        setEmailError('');
        setEmail(value?.trim());
    }

    const handlePasswordChange = (value: string) => {
        setPasswordError('');
        setPassword(value?.trim());
    }

    const handleConfirmPasswordChange = (value: string) => {
        setConfirmPasswordError('')
        setConfirmPassword(value?.trim());
    }

    const handlePhoneChange = (value: string) => {
        setPhoneMobileError('');
        setPhone(value?.trim());
    }

    const handleNameChange = (value: string) => setFirstName(value);

    useEffect(() => {
        // pre-fill from keychain or storage
        setEmail("maximcoding@gmail.com");
        setPassword("123123");
        setConfirmPassword("123123");
        setPhone("0546556585")

        // cleanup on unmount
        return () => {
            setEmail("");
            setPassword("");
            setConfirmPassword("");
            setConfirmPasswordError("")
            setPhoneMobileError("")
        };
    }, []);

    const onSignup = async () => {
        if (isValidForm()) {
            setIsSubmitted(true);
            const onSuccess = () => {
                navigate(SCREENS.VerificationEmail);
            }
            try {
                setIsLoading(true);
                const formattedPhone = formatPhoneNumberWithCountryCode(phone, '972');
                register(email, formattedPhone, password, cameraShot, firstName, onSuccess);
            } catch (error) {
                setError(error);
            } finally {
                setIsLoading(false);
            }
        }
    }


    return (
        <ScreenX preset={'scroll'} style={styles.container}>
            <LinearGradient start={{x: 0, y: 2}} end={{x: 0, y: 0}}
                            colors={['#595959', 'rgba(255, 255, 255, 0)']}
                            style={isKeyboardOpen ? {opacity: 0} : styles.gradient}>
                {!isKeyboardOpen && <UploadAvatar uri={shotUri} onPress={openCamera}/>}
            </LinearGradient>
            <View style={[$screenWithPadding, {paddingTop: isKeyboardOpen ? 0 : 30}]}>
                <EmailInput error={emailError} value={email} setValue={handleEmailChange}/>
                <PasswordInput
                    placeholder={'password'}
                    value={password}
                    setValue={handlePasswordChange}
                    error={passwordError}/>

                <PasswordInput
                    placeholder={'confirmPassword'}
                    value={confirmPassword}
                    setValue={handleConfirmPasswordChange}
                    error={confirmPasswordError}/>

                <View style={{paddingBottom: 20}}>
                    <PhoneInput error={phoneMobileError} value={phone} setValue={handlePhoneChange}/>
                </View>
                {/*TODO TDB */}
                {/*<TextInput*/}
                {/*  autoCapitalize='none'*/}
                {/*  autoCorrect={false}*/}
                {/*  style={$textInput}*/}
                {/*  placeholder={'name'}*/}
                {/*  placeholderTextColor={palette.gray0}*/}
                {/*  value={firstName}*/}
                {/*  onChangeText={handleNameChange}*/}
                {/*/>*/}

                {isLoading && <Loader/>}
                <View style={isKeyboardOpen ? {} : $bottomButton}>
                    <Button
                        disabled={!email || !password || !confirmPassword}
                        style={$buttonStyle}
                        title={'signUp'}
                        onPress={handleSubmit(onSignup)}/>
                </View>
            </View>
        </ScreenX>
    )
}


const styles = StyleSheet.create({
    container: {flex: 1},
    gradient: {
        zIndex: 1,
        width: '100%',
        height: 130,
        alignContent: 'center',
        justifyContent: 'center'
    },
    fields: {flexDirection: 'column', paddingTop: spacing.md},
    center: {justifyContent: 'center'}
})
