import {Text, TextStyle, TouchableOpacity} from "react-native";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {spacing, typography} from "../theme";
import {palette} from "../theme/themes";
import {IconSize} from "../theme/sizing";
import React from "react";
import {useNavigation} from "@react-navigation/native";
import {$headerBackTitleStyle} from "../shared/styles";
import {useTranslation} from "react-i18next";
import usePreviousScreenName from "../hooks/usePreviousScreenName";


export interface HeaderBackButtonProps {
  title?: string;
  onPress?: () => any;
}

const HeaderBackButton = ({onPress, title, ...props}: HeaderBackButtonProps) => {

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
  const renderIcon = () => (<SimpleLineIcon style={{
    padding: spacing.xs,
  }} name={'arrow-left'} color={palette.icon} size={IconSize.BackButton}/>)

  const renderTitle = () => (<Text style={$headerBackTitleStyle}>{t(title || previousScreenName)}</Text>);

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
