import React, {FC, useCallback, useEffect, useLayoutEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {useTranslation} from "react-i18next";
import {$buttonStyle, Button} from "../../components";
import {Credentials} from "../../store/auth.store";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {useStore} from "../../store/app.store";
import {
  $bottomButton,
  $screenWithPadding,
  $shadowBlack,
  $textSmallGray
} from "../../shared/styles";
import {Row, Grid} from "react-native-easy-grid";
import {Alert, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {spacing, typography} from "../../theme";
import {palette} from "../../theme";
import {$textInput} from "../../components/TextInput/styles";
import {isRTL} from "../../i18n";
import {ImageSvg} from "../../assets";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {useAndroidToast} from "../../hooks/useAndroidToast";
import {useFocusEffect} from "@react-navigation/native";
import {Loader} from "../../components/Loader";


interface LoginScreenProps {
}

export const Login: FC<LoginScreenProps> = (props) => {

  const {isKeyboardOpen} = useKeyboardListener();
  const {showToast} = useAndroidToast();
  const {t} = useTranslation();
  const {
    login,
    emailError,
    setEmailError,
    setPasswordError,
    setPhoneError,
    passwordError,
    setUserProfile,
    userSettings,
    userProfile,
    reset,
  } = useStore(state => state);
  const {rememberLogin} = userSettings;
  const {handleSubmit} = useForm<Credentials>();
  const [password, setPassword] = useState(rememberLogin ? userProfile.password : '');
  const [email, setEmail] = useState(rememberLogin ? userProfile.email : '');
  const [isLoading, setIsLoading] = useState(false);

  // after component did mount
  useLayoutEffect(() => {
  }, []);

  useFocusEffect(
    useCallback(() => {
      showToast('Clearing data ..');
      reset();
    }, [])
  );


  useEffect(() => {
    setEmailError('');
    setPasswordError('');
    setPhoneError('');
    setEmail(userProfile.email);
    setPassword(userProfile.password);
  }, []);

  const onLogin = async () => {
    let withEmail = {...userProfile, email};
    if (rememberLogin) {
      withEmail = {...userProfile, email, password};
    }
    setUserProfile(withEmail);
    if (email && password) {
      try {
        setIsLoading(true);
        await login(email, password);
      } catch (e) {
        Alert.alert(JSON.stringify(e));
        setIsLoading(false);
      } finally {
        setIsLoading(false);
      }
    }
  }

  const handleGoogle = () => {
  }

  const handleFacebook = () => {
  }

  const handleEmail = (value: string) => setEmail(value?.trim());
  const handlePassword = (value: string) => setPassword(value?.trim());
  const handleForgotPassword = () => {
  }

  if (isLoading) {
    return <Loader/>
  }

  return (<Grid style={$screenWithPadding}>
    <Row size={2} style={styles.login}>
      <EmailInput error={emailError} value={email} setValue={handleEmail}/>
      <PasswordInput placeholder={'password'} value={password} setValue={handlePassword} error={passwordError}/>
      <View style={styles.underInput}>

        {/*{!isFirstTimeOpen && <CheckboxText title={'rememberMe'}*/}
        {/*                                   checked={userSettings.rememberLogin}*/}
        {/*                                   onPress={setRememberLogin}/>}*/}

        <View style={styles.forgotPassword}>
          <TouchableOpacity onPress={handleForgotPassword}>
            <Text style={$textInput}>{t('forgotPassword')}</Text>
          </TouchableOpacity>
        </View>

      </View>
    </Row>
    <Row size={1} style={[styles.orContainer, isKeyboardOpen && {opacity: 0}]}>
      <Text style={styles.orText}>{t('or')}</Text>
    </Row>
    <Row size={1} style={[styles.center]}>
      <TouchableOpacity
        style={[styles.socialIcons, isKeyboardOpen && {opacity: 0}]}
        onPress={handleGoogle}>
        <ImageSvg.Google height={70} width={70}></ImageSvg.Google>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.socialIcons, isKeyboardOpen && {opacity: 0}]}
        onPress={handleFacebook}>
        <ImageSvg.Facebook height={70} width={70}></ImageSvg.Facebook>
      </TouchableOpacity>
    </Row>
    <View style={[$bottomButton, isKeyboardOpen && {bottom: 40}]}>
      <Button disabled={!email || !password} style={$buttonStyle} title={'signUp'} onPress={handleSubmit(onLogin)}/>
    </View>
  </Grid>);
};

const styles = StyleSheet.create({
  underInput: {
    flexDirection: 'row',
  },
  forgotPassword: {
    flex: 1,
    ...$textSmallGray,
    paddingBottom: spacing.xs,
    flexDirection: 'row',
    justifyContent: `flex-${isRTL ? 'start' : 'end'}`,
    paddingRight: spacing.xxs
  },
  center: {
    justifyContent: "center"
  },
  login: {
    flexDirection: 'column',
    paddingTop: spacing.md,
  },
  orContainer: {alignItems: 'center', justifyContent: 'center', flexDirection: 'row', width: '100%'},
  orText: {
    ...$textSmallGray,
    fontSize: typography.fontSize.normal,
    paddingBottom: spacing.md,
    textAlign: 'center',
    width: 50,
    borderBottomWidth: 1,
    borderBottomColor: palette.gray4
  },
  socialIcons: {
    height: 60,
    width: 60,
    alignItems: 'center',
    justifyContent: 'flex-end',
    ...$shadowBlack,
    borderRadius: 70,
    marginHorizontal: spacing.md,
  }
})
