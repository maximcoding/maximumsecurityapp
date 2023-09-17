import {Text, TextStyle, View, ViewStyle} from "react-native";
import {TextInput} from "./TextInput";
import React from "react";
import {palette} from "../../theme/themes";
import {spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {InputError} from "../InputError";
import {InputLabel} from "./InputLabel";

export interface PasswordErrorProps {
  title: string;
  placeholder?: string;
  value: string;
  setValue: (value: string) => void;
  error: string;
}

export const PasswordInput = ({title, placeholder, value, setValue, error}: PasswordErrorProps) => {
  const {t} = useTranslation()
  return (<>
    <View style={$label}>
      <InputLabel text={title} color={error ? palette.danger : ''}/>
      <InputError text={error}/>
    </View>
    <TextInput
      style={error ? $inputError : {}}
      secureTextEntry={true}
      autoComplete={'current-password'}
      placeholder={placeholder}
      value={value}
      onChangeText={setValue}
    />
  </>)
}


const $label: ViewStyle = {
  flexDirection: 'row',
  justifyContent: 'flex-start'
};

const $inputError: TextStyle = {
  borderColor: palette.danger
}

