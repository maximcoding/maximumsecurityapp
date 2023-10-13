import {TextInput} from "./TextInput";
import React from "react";
import {$textError} from "../../shared/styles";
import {$textInput} from "./styles";

export interface PhoneProps {
  error: string;
  value: string;
  setValue: (value: any) => any;
}

export const PhoneInput = ({error, value, setValue}: PhoneProps) => {
  return (<>
    {/*<View style={$inputLabel}>*/}
    {/*  <InputLabel text={'phone'} color={error ? palette.danger : ''}/>*/}
    {/*  <InputError text={error}/>*/}
    {/*</View>*/}
    <TextInput
      maxLength={12}
      inputMode={'tel'}
      autoCorrect={false}
      style={error ? $textError : $textInput}
      placeholder={'+9725554422'}
      value={value}
      keyboardType="phone-pad"
      onChangeText={setValue}
    />
  </>)
}



