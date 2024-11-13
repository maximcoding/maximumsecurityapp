import {fontSize, palette} from "../../theme";
import {TextInput} from "./TextInput";
import {TextStyle, View, ViewStyle} from "react-native";
import React from "react";
import {$buttonStyle, $buttonTextStyle} from "../Buttons/Button";
import {spacing} from "../../theme";
import {IconName} from "../../assets";
import {IconSvg} from "../IconSvg";
import {$borderRadius, $text, $textSmallGray} from "../../shared/styles";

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
            name={IconName.Search} fillColor={palette.gray4} color={palette.gray1}/>
        <TextInput
            onChange={(item: any) => onChange(item)}
            style={$searchInput}
            placeholderTextColor={placeholderColor || palette.gray2}
            placeholder={placeholder || 'search'}/>
    </View>)
}

const $searchContainer: ViewStyle = {
    height: 50,
    borderRadius: $borderRadius,
    paddingVertical: 0,
    backgroundColor: palette.gray4,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingLeft: spacing.xs,
}

const $searchIcon: TextStyle = {
    paddingTop: 12,
    // padding: spacing.xxs,
}

const $searchInput: TextStyle = {
    flex: 1,
    ...$textSmallGray,
    paddingBottom: spacing.sm,
    borderBottomWidth: 0,
}
