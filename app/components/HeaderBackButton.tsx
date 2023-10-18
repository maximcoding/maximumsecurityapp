import {Text, TextStyle, TouchableOpacity} from "react-native";
import {spacing, typography} from "../theme";
import {palette} from "../theme/themes";
import {IconSize} from "../theme/sizing";
import React from "react";
import {useNavigation} from "@react-navigation/native";
import {$headerBackButtonStyle} from "../shared/styles";
import {useTranslation} from "react-i18next";
import usePreviousScreenName from "../hooks/usePreviousScreenName";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {isRTL} from "../i18n";


export interface HeaderBackButton {
  title?: string;
  onPress?: () => any;
}

const HeaderBackButton = ({onPress, title, ...props}: HeaderBackButton) => {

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
    <Icon name={`chevron-${isRTL ? 'left' : 'right'}`}
          color={palette.white}
          type={IconType.Feather}
          style={{padding: spacing.xs}}
          size={IconSize.BackButton}/>
  )

  const renderTitle = () => (<Text style={$headerBackButtonStyle}>{t(title || previousScreenName)}</Text>);

  return (<TouchableOpacity
    {...props}
    style={$backButtonStyle}
    onPress={handleOnPress}>
    {renderIcon()}
    {renderTitle()}
  </TouchableOpacity>);
}

export default HeaderBackButton


export const $backButtonStyle: TextStyle = {
  flexDirection: 'row',
  textAlign: 'center',
  alignItems: 'center',
  fontSize: typography.fontSize.small,
  fontWeight: '500',
  color: palette.text
}
