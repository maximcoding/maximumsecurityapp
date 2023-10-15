import {HeaderTitle} from "../../components/HeaderTitle";
import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {spacing} from "../../theme";
import {palette} from "../../theme/themes";
import {useTranslation} from "react-i18next";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {IconSize} from "../../theme/sizing";
import React from "react";
import {$header, $headerTitle} from "../../components/Header";
import {$backButtonStyle} from "../../components/HeaderBackButton";

export const SliderBack = ({}: any) => {
  return (
    <View style={$container}>
      <BackButton/>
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
