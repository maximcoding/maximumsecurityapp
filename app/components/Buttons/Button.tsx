import React, {ReactNode} from 'react';
import {TouchableOpacity, Text, ViewStyle, Dimensions, TextStyle} from 'react-native';
import {useTranslation} from "react-i18next";
import {fontSize, spacing, typography} from "../../theme";
import {palette} from "../../theme/themes";
import {$borderRadius} from "../../shared/styles";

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
      {children}
      {title && <Text
        adjustsFontSizeToFit={true}
        numberOfLines={1}
        style={{...$buttonTextStyle, ...textStyle}}
        testID="button-text">{t(title ? title : 'Missing button name')}
      </Text>}
    </TouchableOpacity>)
}


export const $buttonTextStyle: TextStyle = {
  fontSize: fontSize.medium,
  fontWeight: '500',
  color: palette.black
}

export const $buttonStyle: ViewStyle = {
  borderWidth: 1,
  borderRadius: $borderRadius,
  backgroundColor: palette.white,
  borderColor: 'transparent',
  paddingVertical: 6,
  alignItems: 'center',
  alignSelf: 'center',
  width: '100%',
};

export const $disabledButtonStyle: ViewStyle = {
  ...$buttonStyle,
  opacity: 0.5
};






