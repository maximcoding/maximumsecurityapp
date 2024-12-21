import React, {ReactNode} from 'react';
import {TouchableOpacity, Text, ViewStyle, TextStyle} from 'react-native';
import {useTranslation} from "react-i18next";
import {palette} from "../../theme";
import {$borderRadius, $buttonText, $textGray} from "../../shared/styles";

export enum ButtonType {
  regular,
  input
}

interface ButtonProps {
  type?: ButtonType;
  style?: ViewStyle | ViewStyle[],
  disabled?: boolean;
  textStyle?: TextStyle | TextStyle[],
  title?: string;
  onPress: () => void;
  children?: ReactNode;
}

export const Button: React.FC<ButtonProps> = (props: ButtonProps) => {
  const {type = ButtonType.regular, style, textStyle, title, onPress, children} = props;
  const {t} = useTranslation();
  return (
    <TouchableOpacity
      {...props}
      testID="button"
      style={[props.disabled ? $disabledButtonStyle : $buttonStyle, style]}
      onPress={onPress}>
      {title && <Text
        adjustsFontSizeToFit={true}
        numberOfLines={1}
        style={[$buttonTextStyle, textStyle]}
        testID="button-text">{t(title ? title : 'Missing button name')}
      </Text>}
    </TouchableOpacity>)
}


export const $buttonTextStyle: TextStyle = {
  width: '100%',
  ...$buttonText
}

export const $buttonStyle: ViewStyle = {
  borderWidth: 1,
  borderRadius: $borderRadius,
  backgroundColor: palette.white,
  borderColor: 'transparent',
  height: 48,
  justifyContent: 'center',
  width: '100%',
};

export const $transparentButtonStyle: TextStyle = {
  ...$buttonStyle,
  backgroundColor: palette.transparent,
  borderColor: palette.white,
  color: palette.white
};

export const $disabledButtonStyle: ViewStyle = {
  ...$buttonStyle,
  opacity: 0.5
};






