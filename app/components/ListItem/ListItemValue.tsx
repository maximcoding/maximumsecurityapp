import {Text, View, ViewStyle} from "react-native";
import {$disabled, $grayedOut, $listItemValue} from "../../shared/styles";

export interface ItemValueElement {
    value: any;
    style?: ViewStyle;
    disabled?: boolean;
}


export const ListItemValue = ({value, style, disabled}: ItemValueElement) => {
    return (<View style={disabled ? $disabled : {}}>
        <Text style={[$listItemValue]}>
            {value ? value : <Text style={$listItemValue}></Text>}
        </Text>
    </View>)
}


