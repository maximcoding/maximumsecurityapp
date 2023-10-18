import {Platform, TouchableOpacity, View, ViewStyle} from "react-native";
import {TextInput} from "./TextInput";
import React, {useState} from "react";
import {palette} from "../../theme/themes";
import {useTranslation} from "react-i18next";
import {IconSize} from "../../theme/sizing";
import {$textInput, $textInputError} from "./styles";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {spacing} from "../../theme";
import {$inputLabel} from "../../shared/styles";
import {InputError} from "../InputError";
import {AppIcon} from "../../assets";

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

  const passwordIcon = showPassword ?
    (<AppIcon.Eye color={palette.white} size={IconSize.Button}/>) :
    (<AppIcon.EyeClose color={palette.white} size={IconSize.Button}/>);

  return (<View>
    <View style={$inputLabel}>
      {/*<InputLabel text={title} color={error ? palette.danger : ''}/>*/}
      <InputError text={error}/>
    </View>
    <View style={{justifyContent: 'center'}}>
      <TextInput
        style={error ? $textInputError : $textInput}
        secureTextEntry={!showPassword}
        autoCorrect={false}
        textContentType={'password'}
        autoCapitalize='none'
        autoComplete={'current-password'}
        placeholder={placeholder}
        placeholderTextColor={palette.text}
        value={value}
        onChangeText={setValue}
      />
      <TouchableOpacity style={{...$eyeIcon, opacity: value ? 1 : 0}} onPress={toggleShowPassword}>
        {passwordIcon}
      </TouchableOpacity>
    </View>
  </View>)
}

const $eyeIcon: ViewStyle = {
  position: 'absolute',
  right: Platform.OS === "ios" ? 50 : spacing.xs
}

