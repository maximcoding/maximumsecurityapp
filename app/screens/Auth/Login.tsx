import React, {FC, useEffect, useLayoutEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {useTranslation} from "react-i18next";
import {$buttonStyle, Button} from "../../components";
import {Credentials} from "../../store/auth.store";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {useStore} from "../../store";
import {$screenWithPadding, $shadowBlack, $textSmallGray} from "../../shared/styles";
import {Row, Grid} from "react-native-easy-grid";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {spacing, typography} from "../../theme";
import {palette} from "../../theme";
import {$textInput} from "../../components/TextInput/styles";
import {isRTL} from "../../i18n";
import {ImageSvg} from "../../assets";
import {CheckBox} from '@rneui/themed';
import {IconSize} from "../../theme/sizing";
import Header from "../../components/Header/Header";
import {BackButton} from "../../components/Header/BackButton";
import {handlePageBack} from "../OnBoarding/OnBoarding";
import {PageTitle} from "../../components/PageTitle";


interface LoginScreenProps {
}

export const Login: FC<LoginScreenProps> = (props) => {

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

  useEffect(() => {
    setEmailError('');
    setPasswordError('');
    setPhoneError('');
    setEmail(userProfile.email);
    setPassword(userProfile.password);
  }, []);

  const onLogin = async () => {
    if (rememberLogin) {
      setUserProfile({...userProfile, email, password});
    }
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
        <TouchableOpacity onPress={setRememberLogin} style={styles.rememberButton}>
          <CheckBox
            checked={userSettings.rememberLogin}
            onPress={setRememberLogin}
            size={IconSize.Button}
            containerStyle={styles.rememberContainer}
            textStyle={styles.rememberMe}
            checkedColor={palette.green}
            title={t('rememberMe')}
            iconType="material-community"
            checkedIcon="checkbox-outline"
            uncheckedIcon={'checkbox-blank-outline'}
          />
        </TouchableOpacity>
        <View style={styles.forgotPassword}>
          <TouchableOpacity onPress={handleForgotPassword}>
            <Text style={$textInput}>{t('forgotPassword')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Row>
    <Row size={1} style={[styles.orContainer]}>
      <Text style={styles.orText}>{t('or')}</Text>
    </Row>
    <Row size={1} style={[styles.center]}>
      <TouchableOpacity
        onPress={handleGoogle}>
        <ImageSvg.Google height={70} width={70} style={styles.socialIcons}></ImageSvg.Google>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={handleFacebook}>
        <ImageSvg.Facebook height={70} width={70} style={styles.socialIcons}></ImageSvg.Facebook>
      </TouchableOpacity>
    </Row>
    <Row size={1} style={styles.center}>
      <Button disabled={!email || !password} style={[$buttonStyle]} title={'signUp'} onPress={handleSubmit(onLogin)}/>
    </Row>
  </Grid>);
};

const styles = StyleSheet.create({
  underInput: {flexDirection: 'row'},
  rememberButton: {flexDirection: 'row'},
  rememberMe: {
    ...$textSmallGray,
  },
  rememberContainer: {backgroundColor: palette.transparent, paddingLeft: 0},
  forgotPassword: {
    flex: 1,
    ...$textSmallGray,
    flexDirection: 'row',
    justifyContent: `flex-${isRTL ? 'start' : 'end'}`,
    paddingTop: spacing.md,
    paddingRight: spacing.xxs
  },
  center: {justifyContent: "center"},
  login: {flexDirection: 'column', paddingTop: spacing.xs},
  orContainer: {alignItems: 'center', justifyContent: 'center', flexDirection: 'row', width: '100%'},
  orText: {
    ...$textSmallGray,
    fontSize: typography.fontSize.normal,
    paddingBottom: spacing.md,
    textAlign: 'center',
    width: 50,
    borderBottomWidth: 1,
    borderBottomColor: palette.gray2
  },
  socialIcons: {
    ...$shadowBlack,
    backgroundColor: '',
    borderRadius: 70,
    marginHorizontal: spacing.md,
  }
})
