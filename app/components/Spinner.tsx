import {$screenCenter} from "../shared/styles";
import {ActivityIndicator, ViewStyle} from "react-native";

export type SpinnerProps = {
  style?: ViewStyle | ViewStyle[]
}
export const Spinner = (props?: SpinnerProps) => {
  return <ActivityIndicator size={50} style={props.style || $screenCenter}/>
}
