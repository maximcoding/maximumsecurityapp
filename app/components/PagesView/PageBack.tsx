import {PageTitle} from "../PageTitle";
import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {spacing} from "../../theme";
import {palette} from "../../theme/themes";
import {useTranslation} from "react-i18next";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../theme/sizing";
import React from "react";
import {$header, $headerTitle} from "../Header";
import {$backButtonStyle} from "../HeaderBackButton";
import {isRTL} from "../../i18n";

export const PageBack = ({disabled, onPress}: any) => {
  return (
    <View style={$container}>
      <BackButton
        disabled={disabled}
        onPress={onPress}/>
    </View>
  )
}

const $container: ViewStyle = {
  ...$header,
  flexDirection: 'column',
  paddingTop: spacing.md,
}

export interface ScreenBackButtonProps {
  title?: string;
  disabled?: boolean;
  onPress?: () => any;
}

const BackButton = ({onPress, disabled, title, ...props}: ScreenBackButtonProps) => {

  const {t} = useTranslation();

  const handleOnPress = () => {
    if (disabled) {
      return;
    }
    if (onPress) {
      onPress();
    } else {
    }
  }

  const renderIcon = () => (
    <Icon name={`chevron-${isRTL ? 'right' : 'left'}`}
          color={disabled ? palette.disabled : palette.white}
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
