import React, {FC, useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {useTranslation} from "react-i18next";
import {SCREENS} from "../index";
import {Screen} from "../../components/Screen";
import {Button} from "../../components";
import {AppStackScreenProps, navigate} from "../../navigators";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {PhoneInput} from "../../components/TextInput/PhoneInput";
import {ViewStyle} from "react-native";
import {useAppStore} from "../../store";

interface SignupScreenProps extends AppStackScreenProps<SCREENS.Signup> {
}

export const SignupScreen: FC<SignupScreenProps> = () => {
  const {t} = useTranslation();
  const {
    register, emailError,
    phoneError,
    passwordError,
    setEmailError,
    setPasswordError,
  } = useAppStore(state => state);
  const {handleSubmit} = useForm<FormData>();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isAuthPasswordHidden, setIsAuthPasswordHidden] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [attemptsCount, setAttemptsCount] = useState(0);

  const validateEmail = () => {
    if (email.length === 0) return "field can't be blank";
    if (email.length < 6) return "must be at least 6 characters";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return "must be a valid";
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

  useEffect(() => {
    // pre-fill from keychain or storage
    setEmail("maximcoding@gmail.com");
    setPassword("Maxim123");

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
    <Screen style={$screen}>

      <EmailInput error={emailError} value={email} setValue={setEmail}/>

      <PasswordInput
        title={'password'}
        value={password}
        setValue={setPassword}
        error={passwordError}/>

      <PasswordInput
        title={'confirmPassword'}
        value={confirmPassword}
        setValue={setConfirmPassword}
        error={confirmPasswordError}/>

      <PhoneInput error={phoneError} value={phone} setValue={setPhone}/>

      <Button
        title={'signUp'}
        onPress={handleSubmit(onSignup)}/>
      <Button
        title={'login'}
        onPress={() => navigate(SCREENS.Login)}/>
    </Screen>
  );
};

const $screen: ViewStyle = {
  flex: 1,
  justifyContent: 'center'
}


