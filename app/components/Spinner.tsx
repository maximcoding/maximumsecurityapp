import {ActivityIndicator, StyleSheet, View, ViewStyle} from "react-native";

export type SpinnerProps = {
  style?: ViewStyle | ViewStyle[]
}
export const Spinner = (props?: SpinnerProps) => {

  return (<View style={{
    ...StyleSheet.absoluteFill as any,
    justifyContent: 'center',
    alignItems: 'center',
  }}>
    <ActivityIndicator animating={true} size={33} style={props.style}/>
  </View>)
}
