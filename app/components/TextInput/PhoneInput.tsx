import {TextStyle, View, ViewStyle} from "react-native";
import {TextInput} from "./TextInput";
import React from "react";
import {palette} from "../../theme/themes";
import {InputError} from "../InputError";
import {InputLabel} from "./InputLabel";
import {$inputLabel, $textStyle} from "../../shared/styles";
import {spacing} from "../../theme";

export interface PhoneProps {
  error: string;
  value: string;
  setValue: (value: any) => any;
}

export const PhoneInput = ({error, value, setValue}: PhoneProps) => {
  return (<>
    <View style={$inputLabel}>
      <InputLabel text={'phone'} color={error ? palette.danger : ''}/>
      <InputError text={error}/>
    </View>
    <TextInput
      maxLength={12}
      inputMode={'tel'}
      autoCorrect={false}
      style={error ? $textError : $text}
      placeholder={'+9725554422'}
      value={value}
      keyboardType="phone-pad"
      onChangeText={setValue}
    />
  </>)
}


const $textError: TextStyle = {
  borderColor: palette.danger,
  color: palette.text,
}

const $text: TextStyle = {
  letterSpacing: 2,
  ...$textStyle,
}



