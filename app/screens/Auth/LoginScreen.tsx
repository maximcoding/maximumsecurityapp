import React, {FC, useEffect, useLayoutEffect, useState} from "react";
import {AppStackScreenProps, navigate} from "../../navigators";
import {useForm} from "react-hook-form";
import {SCREENS} from "../index";
import {useTranslation} from "react-i18next";
import {Button} from "../../components";
import {Screen} from "../../components/Screen";
import {Credentials} from "../../store/auth.store";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {$screenCenter} from "../../shared/styles";
import {useAppStore} from "../../store";

interface LoginScreenProps extends AppStackScreenProps<SCREENS.Login> {
}


export const LoginScreen: FC<LoginScreenProps> = () => {

  const {t} = useTranslation();
  const {login, emailError, passwordError, setIsLoading} = useAppStore(state => state);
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

  const onLogin = async () => {
    await login(email, password);
  }

  return (
    <Screen style={$screenCenter}>
      <EmailInput error={emailError}
                  value={email}
                  setValue={setEmail}/>

      <PasswordInput title={'password'}
                     placeholder={'password'}
                     value={password}
                     setValue={setPassword}
                     error={passwordError}/>
      <Button
        title={'login'}
        onPress={handleSubmit(onLogin)}/>
      <Button
        onPress={() => navigate(SCREENS.Signup)}
        title={'signUp'}/>
    </Screen>
  );
};





