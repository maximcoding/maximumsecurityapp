import {Platform, TouchableOpacity, View, ViewStyle} from "react-native";
import {TextInput} from "./TextInput";
import React, {useState} from "react";
import {palette} from "../../theme";
import {useTranslation} from "react-i18next";
import {IconSize} from "../../theme/sizing";
import {$textInput, $textInputError} from "./styles";
import {spacing} from "../../theme";
import {$inputLabel} from "../../shared/styles";
import {InputError} from "../Errors/InputError";
import {IconSvg} from "../IconSvg";
import {IconName} from "../../assets";

export interface PasswordErrorProps {
  placeholder?: string;
  value: string;
  setValue: (value: string) => void;
  error: string;
}

export const PasswordInput = ({placeholder, value, setValue, error}: PasswordErrorProps) => {
  const {t} = useTranslation()
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const passwordIcon = showPassword ?
    (<IconSvg name={IconName.Eye}
              strokeWidth={0.1}
              color={palette.white}
              size={IconSize.Button}/>) :
    (<IconSvg name={IconName.EyeClose} color={palette.white}
              size={IconSize.Button}/>);

  return (<View>
    {/*<View style={$inputLabel}>*/}
    {/*<InputLabel text={title} color={error ? palette.danger : ''}/>*/}
    {/*<InputError text={error}/>*/}
    {/*</View>*/}
    <View style={{justifyContent: 'center'}}>
      <TextInput
        style={error ? $textInputError : $textInput}
        secureTextEntry={!showPassword}
        autoCorrect={false}
        textContentType={'password'}
        autoCapitalize='none'
        autoComplete={'current-password'}
        placeholder={placeholder}
        placeholderTextColor={palette.gray0}
        value={value}
        onChangeText={setValue}
      />
      <TouchableOpacity style={{...$eyeIcon, opacity: value ? 1 : 0}} onPress={toggleShowPassword}>
        {passwordIcon}
      </TouchableOpacity>
    </View>
    <View style={$inputLabel}>
      <InputError text={error}/>
    </View>
  </View>)
}

const $eyeIcon: ViewStyle = {
  position: 'absolute',
  right: Platform.OS === "ios" ? 50 : spacing.xs
}

