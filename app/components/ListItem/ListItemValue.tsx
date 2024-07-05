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
        <Text style={[$listItemValue, style]}>
            {value ? value : <Text numberOfLines={numberOfLines} style={[$listItemValue, style]}></Text>}
        </Text>
    </View>)
}


