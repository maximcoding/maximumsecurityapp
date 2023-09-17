import {TextStyle, View, ViewStyle} from "react-native";
import {TextInput} from "./TextInput";
import React from "react";
import {palette} from "../../theme/themes";
import {InputError} from "../InputError";
import {InputLabel} from "./InputLabel";

export interface EmailProps {
  error: string;
  value: string;
  setValue: (value: any) => any;
}

export const EmailInput = ({error, value, setValue}: EmailProps) => {
  return (<>
    <View style={$label}>
      <InputLabel text={'email'} color={error ? palette.danger : ''}/>
      <InputError text={error}/>
    </View>
    <TextInput
      style={error ? $textInput : {}}
      placeholder={'email'}
      value={value}
      onChangeText={setValue}
    />
  </>)
}


const $label: ViewStyle = {
  flexDirection: 'row',
  justifyContent: 'flex-start'
};

const $textInput: TextStyle = {
  borderColor: palette.danger,
}



