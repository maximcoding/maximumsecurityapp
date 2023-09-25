import {TextStyle, View, ViewStyle} from "react-native";
import {TextInput} from "./TextInput";
import React from "react";
import {palette} from "../../theme/themes";
import {InputError} from "../InputError";
import {InputLabel} from "./InputLabel";
import {$buttonStyle, $inputLabel, $textStyle} from "../../shared/styles";
import {spacing} from "../../theme";

export interface EmailProps {
  error: string;
  value: string;
  setValue: (value: any) => any;
}

export const EmailInput = ({error, value, setValue}: EmailProps) => {
  return (<>
    <View style={$inputLabel}>
      <InputLabel text={'email'} color={error ? palette.danger : ''}/>
      <InputError text={error}/>
    </View>
    <TextInput
      autoCapitalize='none'
      autoCorrect={false}
      textContentType={'emailAddress'}
      style={error ? $textError : $text}
      placeholder={'email'}
      value={value}
      onChangeText={setValue}
    />
  </>)
}


const $textError: TextStyle = {
  borderColor: palette.danger,
  color: palette.text,
}

const $text: TextStyle = {
  color: palette.text,
  ...$textStyle,
}



