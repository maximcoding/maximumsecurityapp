import React, {Ref, useCallback, useEffect, useRef} from "react";
import {useTranslation} from "react-i18next";
import {TextInput as ReactTextInput, TextStyle} from "react-native";
import {fontFamily, palette, typography} from "../../theme";
import {$borderRadius, $listItemValue} from "../../shared/styles";
import {isRTL} from "../../i18n";
import {spacing} from "../../theme";
import {useRegexValidator} from "../../hooks/useRegexValidator";
import {$textInput} from "./styles";


export type TextInputProps = {
    style?: TextStyle | TextStyle[];
    placeholder?: string;
    placeholderTextColor?: string;
    value?: string;
    onChange?: (value: string) => void;
    minLength?: number;
    maxLength?: number;
    keyboardType?: any;
    editable?: boolean;
    shouldFocusInput?: boolean;
    pattern?: string[],
    onValidation?: (isValid: boolean) => void;
    [x: string]: any;
}

export const TextInput = (props: TextInputProps) => {

    const inputRef = useRef(null);
    const {
        editable = true,
        style,
        placeholder,
        placeholderTextColor,
        shouldFocusInput,
        value,
        onChange,
        ...other
    } = props;

    const {t} = useTranslation();
    const {validatePattern} = useRegexValidator();

    const handleTextChange = useCallback((value) => {
        const {onChange, onValidation} = props;
        const {pattern} = props;
        const isValid = validatePattern(value, pattern);
        onValidation && onValidation(isValid);
        onChange && onChange(value);
    }, [value]);

    useEffect(() => {
        if (shouldFocusInput) {
            if (inputRef.current) {
                inputRef.current?.blur();
                inputRef.current?.focus();
            }
        }
    }, [shouldFocusInput]);

    return (
        <ReactTextInput
            ref={inputRef}
            style={[$style, style]}
            value={value}
            editable={editable}
            autoComplete={props.autoComplete || 'off'}
            keyboardType={props.keyboardType || 'default'}
            minLength={props.minLength}
            maxLength={props.maxLength}
            textAlign={isRTL ? "right" : "left"}
            underlineColorAndroid="transparent"
            clearButtonMode={"while-editing"}
            placeholderTextColor={placeholderTextColor || palette.gray2}
            placeholder={t(placeholder || '')}
            onChangeText={handleTextChange}
            {...other}
        />)
}

const $style: TextStyle = {
    ...$textInput,
    minHeight: 54,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxs,
    color: palette.black,
    backgroundColor: 'transparent',
    borderColor: palette.gray4,
    borderBottomWidth: 0.7,
    borderRadius: $borderRadius,
    fontFamily: fontFamily.proRoundedRegular,
    fontSize: typography.fontSize.small,
}
