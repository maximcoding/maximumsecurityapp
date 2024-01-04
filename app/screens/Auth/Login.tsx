import React, {FC, useCallback, useEffect, useLayoutEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {useTranslation} from "react-i18next";
import {$buttonStyle, Button} from "../../components";
import {Credentials} from "../../store/auth.store";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {useStore} from "../../store";
import {$headerHeight, $screenWithPadding, $shadowBlack, $textSmallGray} from "../../shared/styles";
import {Row, Grid} from "react-native-easy-grid";
import {Alert, StyleSheet, Text, ToastAndroid, TouchableOpacity, View, ViewStyle} from "react-native";
import {spacing, typography} from "../../theme";
import {palette} from "../../theme";
import {$textInput} from "../../components/TextInput/styles";
import {isRTL} from "../../i18n";
import {ImageSvg} from "../../assets";
import {CheckboxText} from "../../components/CheckboxText";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {useIsFirstTimeOpen} from "../../hooks/useIsFirstTimeOpen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {useAndroidToast} from "../../hooks/useAndroidToast";
import {useFocusEffect} from "@react-navigation/native";
import {messaging} from "../../../firebase.config";
import RNRestart from "react-native-restart";


interface LoginScreenProps {
}

export const Login: FC<LoginScreenProps> = (props) => {

  const {isKeyboardOpen} = useKeyboardListener();
  const {isFirstTimeOpen} = useIsFirstTimeOpen();
  const {showToast} = useAndroidToast();
  const {t} = useTranslation();
  const {
    login,
    emailError,
    setEmailError,
    setPasswordError,
    setPhoneError,
    passwordError,
    setRememberLogin,
    setUserProfile,
    userSettings,
    userProfile
  } = useStore(state => state);
  const {rememberLogin} = userSettings;
  const {handleSubmit} = useForm<Credentials>();
  const [password, setPassword] = useState(rememberLogin ? userProfile.password : '');
  const [email, setEmail] = useState(rememberLogin ? userProfile.email : '');

  // after component did mount
  useLayoutEffect(() => {
  }, []);

  useFocusEffect(
    useCallback(() => {
      showToast('Clearing data ..');
      AsyncStorage.clear();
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
      await login(email, password);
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

  return (<Grid style={$screenWithPadding}>
    <Row size={2} style={styles.login}>
      <EmailInput error={emailError} value={email} setValue={handleEmail}/>
      <PasswordInput placeholder={'password'} value={password} setValue={handlePassword} error={passwordError}/>
      <View style={styles.underInput}>

        {!isFirstTimeOpen && <CheckboxText title={'rememberMe'}
                                           checked={userSettings.rememberLogin}
                                           onPress={setRememberLogin}/>}

        <View style={styles.forgotPassword}>
          <TouchableOpacity onPress={handleForgotPassword}>
            <Text style={$textInput}>{t('forgotPassword')}</Text>
          </TouchableOpacity>
        </View>

      </View>
    </Row>
    {!isKeyboardOpen && <>
      <Row size={1} style={[styles.orContainer]}>
        <Text style={styles.orText}>{t('or')}</Text>
      </Row>
      <Row size={1} style={[styles.center]}>
        <TouchableOpacity
          style={styles.socialIcons}
          onPress={handleGoogle}>
          <ImageSvg.Google height={70} width={70}></ImageSvg.Google>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.socialIcons}
          onPress={handleFacebook}>
          <ImageSvg.Facebook height={70} width={70}></ImageSvg.Facebook>
        </TouchableOpacity>
      </Row>
    </>}
    <View style={$buttons}>
      <Button disabled={!email || !password} style={$buttonStyle} title={'signUp'} onPress={handleSubmit(onLogin)}/>
    </View>
  </Grid>);
};

const $buttons: ViewStyle = {
  flex: 1,
  justifyContent: 'flex-end',
  bottom: $headerHeight
}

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
    paddingTop: spacing.lg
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
