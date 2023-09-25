import {Platform, Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {TextInput} from "./TextInput";
import React, {useState} from "react";
import {palette} from "../../theme/themes";
import {spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {InputError} from "../InputError";
import {InputLabel} from "./InputLabel";
import {$inputLabel, $textStyle} from "../../shared/styles";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {IconSize} from "../../theme/sizing";

export interface PasswordErrorProps {
  title: string;
  placeholder?: string;
  value: string;
  setValue: (value: string) => void;
  error: string;
}

export const PasswordInput = ({title, placeholder, value, setValue, error}: PasswordErrorProps) => {
  const {t} = useTranslation()
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const passwordIcon = showPassword ? (
    <SimpleLineIcon name="eye" color={palette.placeholder} size={IconSize.Button}/>
  ) : (
    <SimpleLineIcon name="eye" color={palette.placeholder} size={IconSize.Button}/>
  );

  return (<>
    <View style={$inputLabel}>
      <InputLabel text={title} color={error ? palette.danger : ''}/>
      <InputError text={error}/>
    </View>
    <View style={{justifyContent: 'center'}}>
      <TextInput
        style={error ? $textError : $text}
        secureTextEntry={!showPassword}
        autoCorrect={false}
        autoCapitalize='none'
        autoComplete={'current-password'}
        placeholder={placeholder}
        value={value}
        onChangeText={setValue}
      />
      <TouchableOpacity style={$eyeIcon} onPress={toggleShowPassword}>
        {passwordIcon}
      </TouchableOpacity>
    </View>
  </>)
}

const $eyeIcon: ViewStyle = {
  position: 'absolute',
  right: Platform.OS === "ios" ? 50 : 30
}


const $textError: TextStyle = {
  borderColor: palette.danger,
  color: palette.text,
}

const $text: TextStyle = {
  color: palette.text,
  ...$textStyle,
}
