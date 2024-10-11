import {Text, TextStyle, View, ViewStyle} from "react-native";
import {$disabled, $grayedOut, $listItemValue} from "../../shared/styles";

export interface ItemValueElement {
    value: any;
    numberOfLines?: number;
    style?: TextStyle;
    disabled?: boolean;
}


export const ListItemValue = ({value, style, disabled, numberOfLines}: ItemValueElement) => {
    return (<View style={disabled ? $disabled : {}}>
        <Text numberOfLines={numberOfLines} style={[$listItemValue, style]}>{value}</Text>
    </View>)
}


