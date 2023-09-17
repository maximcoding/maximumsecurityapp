import React, {FC, useEffect, useLayoutEffect, useState} from "react";
import {AppStackScreenProps, navigate} from "../../navigators";
import {useForm} from "react-hook-form";
import {SCREENS} from "../index";
import {useTranslation} from "react-i18next";
import {Button, TextInput} from "../../components";
import {Screen} from "../../components/Screen";
import {ActivityIndicator, Text, TextStyle} from "react-native";
import {spacing} from "../../theme";
import {palette} from "../../theme/themes";
import {Credentials, useAuthStore} from "../../store/auth.store";
import {useNavigation} from "@react-navigation/native";
import {Loader} from "../../components/Loader";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";

interface LoginScreenProps extends AppStackScreenProps<SCREENS.Login> {
}


export const LoginScreen: FC<LoginScreenProps> = () => {

  const {t} = useTranslation();
  const {login, isLoading, emailError, passwordError} = useAuthStore();

  const {handleSubmit} = useForm<Credentials>();
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [attemptsCount, setAttemptsCount] = useState(0);

  // after component did mount
  useLayoutEffect(() => {
    // return () => resetStatus()
  }, []);

  useEffect(() => {
    // pre-fill from keychain or storage
    setEmail("maximcoding@gmail.com");
    setPassword("Maxim123");
    // cleanup on unmount
    return () => {
      setPassword("");
      setEmail("");
    };
  }, []);

  const onLogin = async () => await login(email, password);

  if (isLoading) {
    return <Loader/>
  }

  return (
    <Screen>
      <EmailInput error={emailError}
                  value={email}
                  setValue={setEmail}/>
      <PasswordInput title={'password'}
                     placeholder={'password'}
                     value={password}
                     setValue={setPassword}
                     error={passwordError}/>
      <Button
        name={'login'}
        onPress={handleSubmit(onLogin)}/>
      <Button
        onPress={() => navigate(SCREENS.Signup)}
        name={'signUp'}/>
    </Screen>
  );
};

const $label: TextStyle = {
  paddingHorizontal: spacing.xs,
  color: palette.primary,
}



