import {Dimensions, Text, TextStyle, View} from "react-native";
import {ImageSvg} from "../assets";
import {palette} from "../theme/themes";
import LinearGradient from "react-native-linear-gradient";
import React from "react";

type ScreenModalProps = {
  children: any;
  style?: TextStyle;
};

export const ScreenModal = ({children, style}: ScreenModalProps) => {

  const {height, width} = Dimensions.get('window');

  return (<LinearGradient colors={['rgba(154,40,40,0)', 'rgba(255, 255, 255, 1)']}
                          style={{height: 200}}>

    <View style={{marginTop: 40}}>
      <ImageSvg.ModalButton style={{alignSelf: 'center', marginTop: -15}}/></View>
    <View style={{
      backgroundColor: palette.background,
      borderTopEndRadius: 40,
      borderTopStartRadius: 40,
      ...style,
    }}>
      {children}
    </View>

  </LinearGradient>)
}
