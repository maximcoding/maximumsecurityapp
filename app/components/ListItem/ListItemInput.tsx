import {KeyboardType, Text, View} from "react-native";
import {$flex1, $textWhite} from "../../shared/styles";
import {TextInput} from "../TextInput/TextInput";
import {palette} from "../../theme";
import React from "react";
import {PasswordInput} from "../TextInput/PasswordInput";

export interface ListItemInputProps {
    value: string;
    placeholder?: string;
    isPassword?: boolean;
    keyboardType?: KeyboardType;
    title: string;
    onChange: any;
}

export const ListItemInput = (props: ListItemInputProps) => {

    const {value, keyboardType, title, onChange, placeholder, isPassword} = props;

    return <>
        <View style={$flex1}>
            <Text style={$text}>{title}</Text>
        </View>
        <View style={{flex: 4}}>
            {isPassword && <PasswordInput
                value={value}
                iconColor={palette.transparent}
                iconStyle={$passwordIconStyle}
                inputStyle={$passwordInput}
                setValue={onChange}
                placeholder={placeholder}
                error={''}
            />}
            {!isPassword && <TextInput
                placeholder={placeholder}
                keyboardType={keyboardType || 'default'}
                value={value}
                style={$input} onChange={onChange}/>}
        </View>
    </>
}

const $text = {
    ...$textWhite,
    paddingTop: 10,
}

const $input = {
    color: palette.white,
    borderBottomWidth: 0
}

const $passwordIconStyle = {top: 26};

const $passwordInput = {
    paddingLeft: 10,
    top: 12,
    height: 40,
    color: palette.white,
    borderBottomWidth: 0
}