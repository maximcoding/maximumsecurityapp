import React, {FC, useEffect, useLayoutEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {useTranslation} from "react-i18next";
import {$buttonStyle, Button} from "../../components";
import {Credentials} from "../../store/auth.store";
import {EmailInput} from "../../components/TextInput/EmailInput";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {useAppStore} from "../../store";
import {$screen, $shadow, $textStyle} from "../../shared/styles";
import {Row, Grid} from "react-native-easy-grid";
import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {spacing} from "../../theme";
import {AppIcon} from "../../assets";
import {palette} from "../../theme/themes";
import {$textInput} from "../../components/TextInput/styles";
import {normalize} from "@rneui/themed";
import {isRTL} from "../../i18n";

interface LoginScreenProps {
}

export const Login: FC<LoginScreenProps> = () => {

  const {t} = useTranslation();
  const [index, setIndex] = React.useState(0);
  const {login, emailError, passwordError, setIsLoading} = useAppStore(state => state);
  const {handleSubmit} = useForm<Credentials>();
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  // after component did mount
  useLayoutEffect(() => {
    // return () => resetStatus()
  }, []);

  useEffect(() => {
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

  const handleGoogle = () => {
  }

  const handleFacebook = () => {
  }

  const handleForgotPassword = () => {

  }

  return (<Grid style={$screen}>
    <Row size={2} style={{flexDirection: 'column', paddingTop: spacing.xs}}>
      <EmailInput error={emailError} value={email} setValue={setEmail}/>
      <PasswordInput title={'password'} placeholder={'password'} value={password} setValue={setPassword}
                     error={passwordError}/>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: `flex-${isRTL ? 'start' : 'end'}`,
          paddingTop: spacing.md,
          paddingRight: spacing.xxs
        }}>
        <TouchableOpacity onPress={handleForgotPassword}>
          <Text style={$textInput}>{t('forgotPassword')}</Text>
        </TouchableOpacity>
      </View>
    </Row>
    <Row size={1} style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'row', width: '100%'}}>
      <Text style={$orText}>{t('or')}</Text>
    </Row>
    <Row size={1} style={{justifyContent: "center"}}>
      <TouchableOpacity
        onPress={handleGoogle}>
        <AppIcon.Google
          height={70}
          width={70}
          style={$socialIcon}></AppIcon.Google>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={handleFacebook}>
        <AppIcon.Facebook
          height={70}
          width={70}
          style={$socialIcon}>
        </AppIcon.Facebook>
      </TouchableOpacity>
    </Row>
    <Row size={1} style={{justifyContent: "center"}}>
      <Button style={[$buttonStyle]} title={'signUp'} onPress={handleSubmit(onLogin)}/>
    </Row>
  </Grid>);
};

const $orText: TextStyle = {
  ...$textStyle,
  fontSize: normalize(16),
  paddingBottom: spacing.md,
  textAlign: 'center',
  width: 50,
  borderBottomWidth: 1,
  borderBottomColor: palette.borderColor
}

const $socialIcon: ViewStyle = {
  ...$shadow,
  backgroundColor: 'transparent',
  borderRadius: 70,
  marginHorizontal: spacing.md,
}
