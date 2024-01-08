import {Dimensions, Text, TextStyle, View} from "react-native";
import {ImageSvg} from "../../assets";
import {palette, spacing} from "../../theme";
import LinearGradient from "react-native-linear-gradient";
import React from "react";
import {Screen} from "./Screen";

type ScreenModalProps = {
  children: any;
  style?: TextStyle;
};

export const ScreenModal = ({children, style}: ScreenModalProps) => {

  return (<LinearGradient colors={['rgba(154,40,40,0)', 'rgba(255, 255, 255, 1)']} style={{flex: 1}}>

    <View style={{marginTop: 40}}>
      <ImageSvg.ModalButton style={{alignSelf: 'center', marginTop: -spacing.sm}}/></View>
    <View style={{
      backgroundColor: palette.black,
      borderTopEndRadius: 40,
      borderTopStartRadius: 40,
      ...style,
      flex: 1,
    }}>
      {children}
    </View>
  </LinearGradient>)
}
