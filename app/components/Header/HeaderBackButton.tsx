import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {spacing, typography} from "../../theme";
import {palette} from "../../theme/themes";
import React from "react";
import {useNavigation} from "@react-navigation/native";
import {$headerBackButtonStyle, $headerHeight, $screenPadding} from "../../shared/styles";
import {useTranslation} from "react-i18next";
import usePreviousScreenName from "../../hooks/usePreviousScreenName";
import {BackIcon} from "./BackIcon";

export type HeaderBackButton = {
  title?: string;
  showTitle?: boolean;
  style?: ViewStyle;
  onPress?: () => any;
}

export const HeaderBackButton = ({onPress, title, style, showTitle = true, ...props}: HeaderBackButton) => {

  const previousScreenName = usePreviousScreenName();
  const {t} = useTranslation()
  const navigation = useNavigation();

  const handleOnPress = () => {
    if (onPress) {
      onPress();
    } else {
      navigation.goBack();
    }
  }

  const renderPreviousScreenTitle = () => (
    <Text style={$headerBackButtonStyle}>{t(title || previousScreenName)}</Text>);

  return (<TouchableOpacity
    onPress={handleOnPress}
    style={[$headerBackButton, style]}>
    <BackIcon disabled={false}/>
    {showTitle && renderPreviousScreenTitle()}
  </TouchableOpacity>);
}

export const $headerBackButton: TextStyle = {
  justifyContent: 'center',
  height: $headerHeight,
  width: 50,
  fontSize: typography.fontSize.small,
  fontWeight: '500',
  color: palette.text,
}
