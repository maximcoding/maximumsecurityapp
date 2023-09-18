import React, {ReactNode} from 'react';
import {TouchableOpacity, Text, ViewStyle, TextStyle} from 'react-native';
import {spacing} from "../../theme";
import {palette} from "../../theme/themes";
import {useTranslation} from "react-i18next";

interface ButtonProps {
  style?: ViewStyle,
  textStyle?: ViewStyle,
  name?: string;
  onPress: () => void;
  children?: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({style, textStyle, name, onPress, children}) => {
  const {t} = useTranslation();
  return (
    <TouchableOpacity
      testID="button"
      style={{...$buttonStyle, ...style}}
      onPress={onPress}>
      {children}
      {name && <Text
        adjustsFontSizeToFit={true}
        numberOfLines={1}
        style={{...$textStyle, ...textStyle}}
        testID="button-text">{t(name ? name : 'Missing button name')}
      </Text>}
    </TouchableOpacity>)

}


const $buttonStyle: ViewStyle = {
  margin: spacing.xs,
  borderWidth: 1,
  borderRadius: 4,
  backgroundColor: palette.button,
  borderColor: palette.borderColor,
  paddingVertical: spacing.md,
  paddingHorizontal: spacing.xxl,
  alignItems: 'center',
};

const $textStyle: TextStyle = {
  color: palette.text,
  fontWeight: '600'

}
