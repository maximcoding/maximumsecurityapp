import React, {ReactNode} from 'react';
import {TouchableOpacity, Text, ViewStyle, TextStyle} from 'react-native';
import {spacing, typography} from "../../theme";
import {palette} from "../../theme/themes";
import {useTranslation} from "react-i18next";

export enum ButtonType {
  regular,
  input
}

interface ButtonProps {
  type?: ButtonType;
  style?: any,
  textStyle?: ViewStyle,
  title?: string;
  onPress: () => void;
  children?: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
                                                type = ButtonType.regular,
                                                style,
                                                textStyle,
                                                title,
                                                onPress,
                                                children
                                              }) => {
  const {t} = useTranslation();
  return (
    <TouchableOpacity
      testID="button"
      style={{...$buttonStyle, ...style}}
      onPress={onPress}>
      {children}
      {title && <Text
        adjustsFontSizeToFit={true}
        numberOfLines={1}
        style={{...$textStyle, ...textStyle}}
        testID="button-text">{t(title ? title : 'Missing button name')}
      </Text>}
    </TouchableOpacity>)

}


export const $buttonStyle: ViewStyle = {
  marginTop: spacing.lg,
  borderWidth: 1,
  borderRadius: 10,
  backgroundColor: palette.button,
  borderColor: palette.borderColor,
  paddingVertical: spacing.md,
  alignItems: 'center',
};

const $textStyle: TextStyle = {
  color: palette.text,
  fontSize: typography.fontSize.medium,
  fontWeight: '600'
}
