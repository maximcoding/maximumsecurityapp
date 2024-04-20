import {fontSize, palette} from "../../theme";
import {TextInput} from "./TextInput";
import {TextStyle, View, ViewStyle} from "react-native";
import React from "react";
import {$buttonStyle, $buttonTextStyle} from "../Buttons/Button";
import {spacing} from "../../theme";
import {IconName} from "../../assets";
import {IconSvg} from "../IconSvg";
import {$text} from "../../shared/styles";

export type SearchInputProps = {
    placeholder?: string;
    inputStyle?: TextStyle;
    placeholderColor?: string;
    containerStyle?: TextStyle;
    iconStyle?: TextStyle;
    iconSize?: number;
    onChange: (item: string) => any;
}

export const SearchInput = (props: SearchInputProps) => {

    const {placeholder, placeholderColor, iconStyle, containerStyle, onChange} = props;

    return (<View style={[$searchContainer, containerStyle]}>
        <IconSvg
            style={[$searchIcon, iconStyle]}
            name={IconName.Search} fillColor={'#D9D9D9'} color={palette.black}/>
        <TextInput
            onChange={(item: any) => onChange(item)}
            style={$searchInput}
            placeholderTextColor={placeholderColor || palette.gray4}
            placeholder={placeholder || 'search'}/>
    </View>)
}

const $searchContainer: ViewStyle = {
    ...$buttonStyle,
    paddingVertical: 0,
    backgroundColor: '#D9D9D9',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingLeft: spacing.xs,
}

const $searchIcon: TextStyle = {
    paddingTop: 12,
    padding: spacing.xxs,
}

const $searchInput: TextStyle = {
    flex: 1,
    ...$text,
    fontSize: fontSize.small,
    paddingBottom: spacing.xs,
    paddingTop: spacing.xs,
    borderBottomWidth: 0,
}
