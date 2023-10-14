import {TextInput} from "./TextInput";
import React from "react";
import {$inputLabel, $textError} from "../../shared/styles";
import {$textInput} from "./styles";
import {View} from "react-native";
import {InputError} from "../InputError";
import {palette} from "../../theme/themes";

export interface PhoneProps {
  error: string;
  value: string;
  setValue: (value: any) => any;
}

export const PhoneInput = ({error, value, setValue}: PhoneProps) => {
  return (<View>
    <View style={$inputLabel}>
      {/*<InputLabel text={'phone'} color={error ? palette.danger : ''}/>*/}
      <InputError text={error}/>
    </View>
    <TextInput
      maxLength={12}
      inputMode={'tel'}
      autoCorrect={false}
      style={error ? $textError : $textInput}
      placeholder={'phoneNumber'}
      placeholderTextColor={palette.text}
      value={value}
      keyboardType="phone-pad"
      onChangeText={setValue}
    />
  </View>)
}



