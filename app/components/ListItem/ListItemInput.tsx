import {KeyboardType, SafeAreaView, Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {$flex1, $rowCenter, $textSmallGray, $textSmallWhite, $textWhite} from "../../shared/styles";
import {TextInput} from "../TextInput/TextInput";
import {palette, spacing} from "../../theme";
import React from "react";
import {PasswordInput} from "../TextInput/PasswordInput";
import {useTranslation} from "react-i18next";

export interface ListItemInputProps {
    disabled?: boolean;
    value: string;
    style?: TextStyle;
    placeholder?: string;
    isPassword?: boolean;
    keyboardType?: KeyboardType;
    title: string;
    valueButton?: boolean;
    onValuePress?: any;
    onChange?: any;
}

export const ListItemInput = (props: ListItemInputProps) => {

    const {t} = useTranslation();
    const {value, style, keyboardType, valueButton, title, onValuePress, onChange, placeholder, isPassword} = props;

    return <View style={{flexDirection: 'row', alignItems: 'center'}}>
        {title && <Text style={$text}>{t(title)}</Text>}

        {valueButton && <TouchableOpacity onPress={onValuePress}>
            <Text style={$value}>{value}</Text>
        </TouchableOpacity>}

        {!valueButton && <View style={{
            flex: 1
        }}>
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
                editable={!props.disabled}
                placeholder={placeholder}
                keyboardType={keyboardType || 'default'}
                value={value}
                style={$input} onChange={onChange}/>}
        </View>}
    </View>
}

const $text: TextStyle = {
    ...$textWhite,
    flex: 1,
}

const $input: TextStyle = {
    color: palette.white,
    borderBottomWidth: 0,
    bottom: 4
}

const $value: TextStyle = {
    ...$textSmallGray,
    paddingVertical: spacing.xs,
}

const $passwordIconStyle = {top: 26};

const $passwordInput = {
    top: 10,
    height: 40,
    color: palette.white,
    borderBottomWidth: 0
}
