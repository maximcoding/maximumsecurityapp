import React, {FC, useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {$buttonStyle, Button} from "../../components";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {PhoneInput} from "../../components/TextInput/PhoneInput";
import {$screenWithPadding} from "../../shared/styles";
import {Grid, Row} from "react-native-easy-grid";
import {StyleSheet, View} from "react-native";
import {UploadImage} from "../../components/UploadImage";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {useStore} from "../../store";
import {requestAndroidCameraPermission} from "../../utils/permissions";
import {isIOS} from "../../utils";
import {launchCamera} from "react-native-image-picker";
import {spacing} from "../../theme";
import {useApiService} from "../../services/api.service";
import useFrontCamera from "../../hooks/useFrontCamera";
import LinearGradient from "react-native-linear-gradient";

interface SignupScreenProps {
}

export const Signup: FC<SignupScreenProps> = () => {

  const {
    register,
    emailError,
    passwordError,
    setEmailError,
    setPasswordError,
  } = useStore(state => state);

  const {cameraShot, openCamera} = useFrontCamera();
  const {isKeyboardOpen} = useKeyboardListener();
  const {handleSubmit} = useForm<FormData>();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [phoneMobileError, setPhoneMobileError] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isAuthPasswordHidden, setIsAuthPasswordHidden] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [attemptsCount, setAttemptsCount] = useState(0);
  const {createUserWithEmailAndPassword, uploadUserImage, createUser} = useApiService();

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
    if (phone) {
      setPhoneMobileError(phoneErrorText);
    }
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

  useEffect(() => {
    // pre-fill from keychain or storage
    setEmail("");
    setPassword("");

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
      await register(email, phone, password, cameraShot);
    }
  }

  return (
    <View style={styles.container}>
      {!isKeyboardOpen &&
        <LinearGradient start={{x: 0, y: 2}} end={{x: 0, y: 0}}
                        colors={['#a1a0a0', 'rgba(255, 255, 255, 0)']}
                        style={styles.gradient}>
          <UploadImage
            uri={cameraShot}
            onPress={openCamera}/>
        </LinearGradient>}
      <Grid style={$screenWithPadding}>
        <Row size={3} style={styles.fields}>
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

          <PhoneInput error={phoneMobileError} value={phone} setValue={handlePhoneChange}/>

        </Row>
        <Row size={1} style={styles.center}>
          <Button
            disabled={!email || !password || !confirmPassword}
            style={$buttonStyle}
            title={'signUp'}
            onPress={handleSubmit(onSignup)}/>
        </Row>
      </Grid>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {flex: 1},
  gradient: {
    zIndex: 1,
    width: '100%',
    height: 142,
    alignContent: 'center',
    justifyContent: 'center'
  },
  fields: {flexDirection: 'column', paddingTop: spacing.md},
  center: {justifyContent: 'center'}
})
