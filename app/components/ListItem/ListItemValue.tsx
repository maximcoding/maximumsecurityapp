import {Text, ViewStyle} from "react-native";
import {$listItemValue} from "../../shared/styles";

export interface ItemValueElement {
  value: any;
  style?: ViewStyle
}


export const ListItemValue = ({value, style}: ItemValueElement) => {
  return (<Text style={[$listItemValue, style]}>{value ? value : <Text style={$listItemValue}>0</Text>}</Text>)
}


