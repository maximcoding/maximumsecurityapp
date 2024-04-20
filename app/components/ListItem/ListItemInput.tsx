import {KeyboardType, Text, View} from "react-native";
import {$flex1, $textWhite} from "../../shared/styles";
import {TextInput} from "../TextInput/TextInput";
import {palette} from "../../theme";
import React from "react";

export interface ListItemInputProps {
    value: string;
    keyboardType?: KeyboardType;
    title: string;
    onChange: any;
}

export const ListItemInput = (props: ListItemInputProps) => {

    const {value, keyboardType, title, onChange} = props;

    return <>
        <View style={$flex1}>
            <Text style={$text}>{title}</Text>
        </View>
        <View style={{flex: 4}}>
            <TextInput
                keyboardType={keyboardType || 'default'}
                value={value}
                style={$input} onChange={onChange}/>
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