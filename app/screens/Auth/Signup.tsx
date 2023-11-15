import React, {FC, useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {useTranslation} from "react-i18next";
import {$buttonStyle, Button} from "../../components";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {PhoneInput} from "../../components/TextInput/PhoneInput";
import {useStore} from "../../store";
import {$screen, $screenWithPadding, $shadowBlack} from "../../shared/styles";
import {Grid, Row} from "react-native-easy-grid";
import {spacing} from "../../theme";
import {Keyboard, StyleSheet, TouchableOpacity, View} from "react-native";
import {ImageSvg} from "../../assets";
import LinearGradient from "react-native-linear-gradient";
import {UploadImage} from "../../components/UploadImage";

interface SignupScreenProps {
}

export const Signup: FC<SignupScreenProps> = (props) => {

  const {t} = useTranslation();
  const {
    register,
    emailError,
    phoneError,
    passwordError,
    setEmailError,
    setPasswordError
  } = useStore(state => state);
  const {handleSubmit} = useForm<FormData>();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [isAuthPasswordHidden, setIsAuthPasswordHidden] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [attemptsCount, setAttemptsCount] = useState(0);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  const validateEmail = () => {
    // if (email.length === 0) return "field can't be blank";
    // if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "must be a valid";
    return "";
  };

  const validatePassword = () => {
    if (password.length !== confirmPassword.length) return "not match";
    if (password.length < 6) return "must be at least 6 characters";
    return "";
  };

  const validateConfirmPassword = () => {
    if (confirmPassword.length !== password.length) return "not match";
    return "";
  };

  // TODO validate phone
  const validatePhoneNumber = () => {
    if (!phone) return "not match";
  };

  const isValidForm = () => {
    const emailErrorText = validateEmail();
    const passwordErrorText = validatePassword();
    const confirmPasswordErrorText = validateConfirmPassword();
    setEmailError(emailErrorText);
    setPasswordError(passwordErrorText);
    setConfirmPasswordError(confirmPasswordErrorText);
    return emailErrorText.trim()
      .concat(passwordErrorText.trim())
      .concat(confirmPasswordErrorText.trim()) === ''
  }

  const handleEmailChange = (value: string) => setEmail(value?.trim());

  const handlePasswordChange = (value: string) => setPassword(value?.trim());

  const handleConfirmPasswordChange = (value: string) => setConfirmPassword(value?.trim());

  const handlePhoneChange = (value: string) => setEmail(value?.trim());

  useEffect(() => {
    Keyboard.addListener('keyboardDidShow', () => setIsKeyboardOpen(true));
    Keyboard.addListener('keyboardDidHide', () => setIsKeyboardOpen(false));

    // pre-fill from keychain or storage
    setEmail("");
    setPassword("");

    // cleanup on unmount
    return () => {
      setConfirmPasswordError("")
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    };
  }, []);

  const onSignup = async () => {
    if (isValidForm()) {
      await register(email, phone, password);
    }
  }

  return (
    <View style={styles.container}>
      {!isKeyboardOpen && <UploadImage/>}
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

          <PhoneInput error={phoneError} value={phone} setValue={handlePhoneChange}/>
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
  fields: {flexDirection: 'column'},
  center: {justifyContent: 'center'}
})
