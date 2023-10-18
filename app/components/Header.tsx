import {HeaderTitle} from "./HeaderTitle";
import React from "react";
import {$background} from "../shared/styles";
import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {palette} from "../theme/themes";
import {spacing} from "../theme";
import {useTranslation} from "react-i18next";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../theme/sizing";
import {normalize} from "@rneui/themed";
import {$backButtonStyle} from "./HeaderBackButton";

export const Header = ({showBack = true, title}: any) => {
  return (
    <View style={$header}>
      <View style={$backButtonStyle}>
        {showBack && <BackButton/>}
      </View>
      <HeaderTitle title={title}/>
    </View>)
}

export const $header: ViewStyle = {
  ...$background,
  flex: 1,
  alignSelf: 'center',
}


export interface ScreenBackButtonProps {
  title?: string;
  onPress?: () => any;
}

const BackButton = ({onPress, title, ...props}: ScreenBackButtonProps) => {

  const {t} = useTranslation()

  const handleOnPress = () => {
    if (onPress) {
      onPress();
    } else {
    }
  }

  const renderIcon = () => (
    <Icon name="chevron-left"
          color={palette.white}
          type={IconType.Feather}
          style={{padding: spacing.xs}}
          size={IconSize.BackButton}/>
  )

  const renderTitle = () => (<Text style={$headerTitle}>{t(title)}</Text>);

  return (<TouchableOpacity
    {...props}
    style={$backButtonStyle}
    onPress={handleOnPress}>
    {renderIcon()}
    {renderTitle()}
  </TouchableOpacity>);
}


export const $headerTitle: TextStyle = {
  fontSize: normalize(32),
  textAlign: 'center',
  fontWeight: '600',
  color: palette.white,
}
