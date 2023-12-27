import {TextInput} from "./TextInput";
import React from "react";
import {$textInput, $textInputError} from "./styles";
import {View} from "react-native";
import {$inputLabel} from "../../shared/styles";
import {InputError} from "../Errors/InputError";
import {palette} from "../../theme";

export interface EmailProps {
  error: string;
  value: string;
  setValue: (value: any) => any;
}

export const EmailInput = ({error, value, setValue}: EmailProps) => {
  return (<View>
    {/*<View style={$inputLabel}>*/}
    {/*<InputLabel text={'email'} color={error ? palette.danger : ''}/>*/}
    {/*<InputError text={error}/>*/}
    {/*</View>*/}
    <TextInput
      autoCapitalize='none'
      autoCorrect={false}
      textContentType={'emailAddress'}
      style={error ? $textInputError : $textInput}
      placeholder={'enterEmail'}
      placeholderTextColor={palette.gray0}
      value={value}
      onChangeText={setValue}
    />
    <View style={$inputLabel}>
      <InputError text={error}/>
    </View>
  </View>)
}




