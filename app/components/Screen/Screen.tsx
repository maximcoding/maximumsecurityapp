import {ScrollView, TextStyle, View, ViewStyle} from "react-native";
import React from "react";
import {Loader} from "../Loader";
import {useStore} from "../../store";
import {palette} from "../../theme";

export interface ScreenContainerProps {
  style?: ViewStyle | ViewStyle[];
  children: any;
  title?: string;
}

export const Screen: React.FC<ScreenContainerProps> = ({style, children, title}) => {

  const {isLoading} = useStore();

  return (<View style={[style$, style]}>{isLoading ? <Loader/> : children}</View>)
}

const style$: ViewStyle = {
  flex: 1,
  width: '100%',
  flexDirection: 'column',
};
