import {KeyboardType, SafeAreaView, Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {
    $flex1, $listItemTitle,
    $listItemValue,
    $rowCenter,
    $screenWithPadding,
    $textSmallGray,
    $textSmallWhite,
    $textWhite
} from "../../shared/styles";
import {TextInput} from "../TextInput/TextInput";
import {palette, spacing} from "../../theme";
import React from "react";
import {PasswordInput} from "../TextInput/PasswordInput";
import {useTranslation} from "react-i18next";

export interface ListItemInputProps {
    disabled?: boolean;
    value: string;
    style?: TextStyle;
    inputStyle?: TextStyle;
    placeholder?: string;
    isPassword?: boolean;
    keyboardType?: KeyboardType;
    title: string;
    titleStyle?: TextStyle;
    valueButton?: boolean;
    onValuePress?: any;
    maxLength?: number;
    isEditable?: boolean;
    onChange?: any;
}

export const ListItemInput = (props: ListItemInputProps) => {

    const {t} = useTranslation();
    const {
        value,
        style,
        inputStyle,
        isEditable,
        keyboardType,
        valueButton,
        title,
        titleStyle,
        onValuePress,
        onChange,
        placeholder,
        isPassword
    } = props;

    return <View style={[{flexDirection: 'row', alignItems: 'center'}, {paddingRight: 33}]}>
        {title && <Text style={[$text, $listItemTitle, props.titleStyle]} numberOfLines={1}>{t(title)}</Text>}

        {valueButton && <TouchableOpacity onPress={onValuePress}>
            <Text style={$value}>{value}</Text>
        </TouchableOpacity>}

        {!valueButton && <View style={[{flex: props.inputStyle ? 0 : 0}]}>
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
                maxLength={props?.maxLength}
                editable={!props.disabled || isEditable}
                placeholder={placeholder}
                keyboardType={keyboardType || 'default'}
                value={value}
                style={[$input, props.inputStyle]} onChange={onChange}/>}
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
    bottom: 5,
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
