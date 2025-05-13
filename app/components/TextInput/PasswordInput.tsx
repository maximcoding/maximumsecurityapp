import {Platform, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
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
    maxLength?: number;
    keyboardType?: any;
    inputStyle?: TextStyle;
    iconStyle?: TextStyle;
    placeholderTextColor?: string;
    iconColor?: string;
    value: string;
    autoComplete?: string,
    setValue: (value: string) => void;
    error: string;
}

export const PasswordInput = ({
                                  placeholder,
                                  placeholderTextColor,
                                  inputStyle,
                                  value,
                                  setValue,
                                  iconColor,
                                  iconStyle,
                                  keyboardType,
                                  maxLength,
                                  autoComplete,
                                  error
                              }: PasswordErrorProps) => {
    const {t} = useTranslation()
    const [showPassword, setShowPassword] = useState(false);

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    };

    const passwordIcon = showPassword ?
        (<IconSvg name={IconName.Eye}
                  strokeWidth={0.1}
                  fillColor={iconColor || palette.white}
                  color={iconColor || palette.white}
                  size={IconSize.Button}/>) :
        (<IconSvg name={IconName.EyeClose}
                  fillColor={iconColor || palette.white}
                  color={iconColor || palette.white}
                  size={IconSize.Button}/>);

    return (<View>
        {/*<View style={$inputLabel}>*/}
        {/*<InputLabel text={title} color={error ? palette.danger : ''}/>*/}
        {/*<InputError text={error}/>*/}
        {/*</View>*/}
        <View style={{justifyContent: 'center'}}>
            <TextInput
                maxLength={maxLength}
                keyboardType={keyboardType}
                style={error ? $textInputError : (inputStyle || $textInput)}
                secureTextEntry={!showPassword}
                autoCorrect={false}
                textContentType={'password'}
                autoCapitalize='none'
                autoComplete={autoComplete || 'off'}
                placeholder={placeholder}
                placeholderTextColor={placeholderTextColor || palette.gray0}
                value={value}
                onChangeText={setValue}
            />
            <TouchableOpacity style={[{
                ...$eyeIcon, opacity: value ? 1 : 0,
                width: 50,
                height: 50,
                justifyContent: 'center',
                paddingTop: 20,
                paddingLeft: 12
            }, iconStyle]} onPress={toggleShowPassword}>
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

