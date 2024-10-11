import {TextInput} from "./TextInput";
import React, {useEffect} from "react";
import {$textInput, $textInputError} from "./styles";
import {View} from "react-native";
import {$inputLabel} from "../../shared/styles";
import {InputError} from "../Errors/InputError";
import {palette} from "../../theme";
import {InputLabel} from "./InputLabel.tsx";

export interface EmailProps {
    placeholder?: string;
    error: string;
    value: string;
    disabled?: boolean;
    setValue: (value: any) => any;
}

export const EmailInput = ({placeholder = 'enterEmail', error, value, setValue, disabled}: EmailProps) => {

    return (<View>
        {/*<View style={$inputLabel}>*/}
        {/*    <InputLabel text={'email'} color={error ? palette.orange : ''}/>*/}
        {/*    <InputError text={error}/>*/}
        {/*</View>*/}
        <TextInput
            editable={!disabled}
            autoCapitalize='none'
            autoCorrect={false}
            textContentType={'emailAddress'}
            style={error ? $textInputError : $textInput}
            placeholder={placeholder}
            placeholderTextColor={palette.gray0}
            value={value}
            onChangeText={setValue}
        />
        <View style={$inputLabel}>
            <InputError text={error}/>
        </View>
    </View>)
}




