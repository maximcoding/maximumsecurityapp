import {Button, ScreenX} from "../../components";
import {Text, TextInput, TextStyle, View, ViewStyle} from "react-native";
import {
  $headerHeight,
  $screenWithPadding,
  $textCenter,
  $textSmallWhite,
  $textWhite, alignSelfCenter$
} from "../../shared/styles";
import {useTranslation} from "react-i18next";
import {palette, spacing} from "../../theme";
import React, {useEffect, useRef, useState} from "react";
import {ImageSvg} from "../../assets";
import {navigate} from "../../navigators";
import {SCREENS} from "../index";

export const VerificationCode = () => {

  const NUMBER_REGEX = /^\d+$/;

  const {t} = useTranslation();

  const inputRef1 = useRef(null);
  const inputRef2 = useRef(null);
  const inputRef3 = useRef(null);
  const inputRef4 = useRef(null);

  const [digit1, setDigit1] = useState(null);
  const [digit2, setDigit2] = useState(null);
  const [digit3, setDigit3] = useState(null);
  const [digit4, setDigit4] = useState(null);

  useEffect(() => {
    if (inputRef1.current) {
      inputRef1.current.focus();
    }
  }, []);

  const focusInput = (value, inputRef) => {
    if (value) {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  }

  const isNumeric = (text) => {
    return NUMBER_REGEX.test(text);

  }
  const handleOk = () => {
    // veri
    navigate(SCREENS.SignupSuccess);
  }

  const handleDigit1 = (text) => {
    if (isNumeric(text)) {
      setDigit1(text)
      focusInput(text, inputRef2)
    }
  }
  const handleDigit2 = (text) => {
    if (isNumeric(text)) {
      setDigit2(text)
      focusInput(text, inputRef3)
    }
  }
  const handleDigit3 = (text) => {
    if (isNumeric(text)) {
      setDigit3(text)
      focusInput(text, inputRef4)
    }
  }
  const handleDigit4 = (text) => {
    if (isNumeric(text)) {
      setDigit4(text)
      focusInput(text, inputRef4)
    }
  }

  const isDisabled = () => digit1 === '' || digit2 === '' || digit3 === '' || digit4 === '';

  const borderColorStyle = (value: string) => ({
    borderBottomColor: value != null ? palette.white : palette.gray2
  })

  return <ScreenX preset={'scroll'} style={$screenWithPadding}>
    <Text style={$subTitle}>{t('pleaseEnterTheSmsCode')}</Text>
    <View style={$code}>
      <TextInput
        keyboardType={'numeric'}
        maxLength={1}
        ref={inputRef1}
        onChange={handleDigit1}
        style={[$input, borderColorStyle(digit1)]}/>
      <TextInput
        keyboardType={'numeric'}
        maxLength={1}
        ref={inputRef2}
        onChange={handleDigit2}
        style={[$input, borderColorStyle(digit2)]}/>
      <TextInput
        keyboardType={'numeric'}
        maxLength={1}
        ref={inputRef3}
        onChange={handleDigit3}
        style={[$input, borderColorStyle(digit3)]}/>
      <TextInput
        keyboardType={'numeric'}
        maxLength={1}
        ref={inputRef4}
        onChange={handleDigit4}
        style={[$input, borderColorStyle(digit4)]}/>
    </View>
    <View style={[alignSelfCenter$, {paddingTop: spacing.xl}]}>
      <ImageSvg.PhoneVerify/>
    </View>
    <View style={[$bottomButton]}>
      <Button
        disabled={isDisabled()}

        onPress={handleOk} title={'ok'}/>
    </View>
  </ScreenX>
}

const $subTitle: TextStyle[] = [$textSmallWhite, $textCenter, {
  alignSelf: 'center',
  width: 230,
  letterSpacing: 0.5,
  paddingVertical: spacing.lg
}];
const $code: ViewStyle = {
  ...alignSelfCenter$,
  flexDirection: 'row',
};

const $input: TextStyle[] = [$textWhite, {
  borderBottomWidth: 2,
  width: 60,
  marginHorizontal: spacing.md,
  fontSize: 30,
  textAlign: 'center',
}];

const $bottomButton: ViewStyle = {
  flex: 1,
  justifyContent: 'flex-end',
  bottom: $headerHeight
}
