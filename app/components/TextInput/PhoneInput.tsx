import {TextInput} from "./TextInput";
import React from "react";
import {$inputLabel, $textError} from "../../shared/styles";
import {$textInput} from "./styles";
import {View} from "react-native";
import {InputError} from "../Errors/InputError";
import {palette} from "../../theme";

export interface PhoneProps {
  error: string;
  value: string;
  setValue: (value: any) => any;
}

export const PhoneInput = ({error, value, setValue}: PhoneProps) => {

  return (<View>
    {/*<View style={$inputLabel}>*/}
    {/*<InputLabel text={'phone'} color={error ? palette.danger : ''}/>*/}
    {/*</View>*/}
    <TextInput
      maxLength={13}
      inputMode={'tel'}
      autoCorrect={false}
      style={error ? $textError : $textInput}
      placeholder={'phoneNumber'}
      placeholderTextColor={palette.gray0}
      value={value}
      keyboardType="phone-pad"
      onChangeText={setValue}
    />
      <View style={$inputLabel}>
          <InputError text={error}/>
      </View>
  </View>)
}



