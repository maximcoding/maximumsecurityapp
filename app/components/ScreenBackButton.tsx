import {Text, TextStyle, TouchableOpacity} from "react-native";
import {spacing, typography} from "../theme";
import {palette} from "../theme/themes";
import {IconSize} from "../theme/sizing";
import React from "react";
import {useNavigation} from "@react-navigation/native";
import {$screenBackButtonStyle} from "../shared/styles";
import {useTranslation} from "react-i18next";
import usePreviousScreenName from "../hooks/usePreviousScreenName";
import Icon, {IconType} from "react-native-dynamic-vector-icons";


export interface ScreenBackButtonProps {
  title?: string;
  onPress?: () => any;
}

const ScreenBackButton = ({onPress, title, ...props}: ScreenBackButtonProps) => {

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
  const renderIcon = () => (
    <Icon name="chevron-left"
          color={palette.white}
          type={IconType.Feather}
          style={{padding: spacing.xs}}
          size={IconSize.BackButton}/>
  )

  const renderTitle = () => (<Text style={$screenBackButtonStyle}>{t(title || previousScreenName)}</Text>);

  return (<TouchableOpacity
    {...props}
    style={$backButtonStyle}
    onPress={handleOnPress}>
    {renderIcon()}
    {renderTitle()}
  </TouchableOpacity>);
}

export default ScreenBackButton


export const $backButtonStyle: TextStyle = {
  flexDirection: 'row',
  textAlign: 'center',
  alignItems: 'center',
  fontSize: typography.fontSize.small,
  fontWeight: '500',
  color: palette.text
}
