import {ActivityIndicator, StyleSheet, View, ViewStyle} from "react-native";
import {palette} from "../theme";

export type SpinnerProps = {
  style?: ViewStyle | ViewStyle[];
  color?: string;
}
export const Spinner = (props?: SpinnerProps) => {

  return (<View style={{
    ...StyleSheet.absoluteFill as any,
    justifyContent: 'center',
    alignItems: 'center',
  }}>
    <ActivityIndicator animating={true} color={
      props.color ||
      palette.green} size={33} style={props.style}/>
  </View>)
}
