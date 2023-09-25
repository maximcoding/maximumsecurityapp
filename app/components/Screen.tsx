import {View, ViewStyle} from "react-native";
import React from "react";
import {Loader} from "./Loader";
import {useAppStore} from "../store";

export interface ScreenContainerProps {
  style?: ViewStyle;
  children: any;
}

export const Screen: React.FC<ScreenContainerProps> = ({style, children}) => {

  const {isLoading} = useAppStore();

  return (<View style={[style$, style]}>{isLoading ? <Loader/> : children}</View>)
}

const style$: ViewStyle = {
  flex: 1,
};
