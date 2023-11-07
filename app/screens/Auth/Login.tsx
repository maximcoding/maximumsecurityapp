import React, {FC, useEffect, useLayoutEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {useTranslation} from "react-i18next";
import {$buttonStyle, Button} from "../../components";
import {Credentials} from "../../store/auth.store";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {useStore} from "../../store";
import {$shadowBlack, $textStyle} from "../../shared/styles";
import {Row, Grid} from "react-native-easy-grid";
import {Keyboard, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {spacing} from "../../theme";
import {palette} from "../../theme/themes";
import {$textInput} from "../../components/TextInput/styles";
import {normalize} from "@rneui/themed";
import {isRTL} from "../../i18n";
import {ImageSvg} from "../../assets";

interface LoginScreenProps {
}

export const Login: FC<LoginScreenProps> = () => {

  const {t} = useTranslation();
  const {login, emailError, passwordError} = useStore(state => state);
  const {handleSubmit} = useForm<Credentials>();
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);


  useEffect(() => {
    Keyboard.addListener('keyboardDidShow', () => setIsKeyboardOpen(true));
    Keyboard.addListener('keyboardDidHide', () => setIsKeyboardOpen(false));

    return () => {
      Keyboard.removeAllListeners('keyboardDidShow');
    };
  }, []);

  // after component did mount
  useLayoutEffect(() => {
  }, []);

  useEffect(() => {
    setEmail("");
    setPassword("");
    // cleanup on unmount
    return () => {
      setPassword("");
      setEmail("");
    };
  }, []);

  const onLogin = async () => {
    if (email && password) {
      await login(email, password);
    }
  }

  const handleGoogle = () => {
  }

  const handleFacebook = () => {
  }

  const handleForgotPassword = () => {

  }

  return (<Grid>
    <Row size={2} style={styles.login}>
      <EmailInput error={emailError} value={email} setValue={setEmail}/>
      <PasswordInput placeholder={'password'} value={password} setValue={setPassword} error={passwordError}/>
      <View
        style={styles.forgotPassword}>
        <TouchableOpacity onPress={handleForgotPassword}>
          <Text style={$textInput}>{t('forgotPassword')}</Text>
        </TouchableOpacity>
      </View>
    </Row>
    <Row size={1} style={[styles.orContainer, {display: isKeyboardOpen ? 'none' : 'flex'}]}>
      <Text style={styles.orText}>{t('or')}</Text>
    </Row>
    <Row size={1} style={[styles.center, {display: isKeyboardOpen ? 'none' : 'flex'}]}>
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
  forgotPassword: {
    flexDirection: 'row',
    justifyContent: `flex-${isRTL ? 'start' : 'end'}`,
    paddingTop: spacing.md,
    paddingRight: spacing.xxs
  },
  center: {justifyContent: "center"},
  login: {flexDirection: 'column', paddingTop: spacing.xs},
  orContainer: {alignItems: 'center', justifyContent: 'center', flexDirection: 'row', width: '100%'},
  orText: {
    ...$textStyle,
    fontSize: normalize(16),
    paddingBottom: spacing.md,
    textAlign: 'center',
    width: 50,
    borderBottomWidth: 1,
    borderBottomColor: palette.borderColor
  },
  socialIcons: {
    ...$shadowBlack,
    backgroundColor: '',
    borderRadius: 70,
    marginHorizontal: spacing.md,
  }
})
