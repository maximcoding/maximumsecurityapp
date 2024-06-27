import {Text, View, ViewStyle} from "react-native";
import {$disabled, $grayedOut, $listItemValue} from "../../shared/styles";

export interface ItemValueElement {
    value: any;
    numberOfLines?: number;
    style?: ViewStyle;
    disabled?: boolean;
}


export const ListItemValue = ({value, style, disabled, numberOfLines}: ItemValueElement) => {
    return (<View style={disabled ? $disabled : {}}>
        <Text style={[$listItemValue]}>
            {value ? value : <Text numberOfLines={numberOfLines} style={$listItemValue}></Text>}
        </Text>
    </View>)
}


