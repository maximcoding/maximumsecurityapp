import React, {ReactNode} from 'react';
import {TouchableOpacity, Text, ViewStyle, Dimensions, TextStyle} from 'react-native';
import {useTranslation} from "react-i18next";
import {spacing, typography} from "../../theme";
import {palette} from "../../theme/themes";
import {normalize} from "@rneui/themed";
import {$borderRadius} from "../../shared/styles";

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

export const Button: React.FC<ButtonProps> = (props: ButtonProps) => {
  const {type = ButtonType.regular, style, textStyle, title, onPress, children} = props;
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
        style={{...$buttonTextStyle, ...textStyle}}
        testID="button-text">{t(title ? title : 'Missing button name')}
      </Text>}
    </TouchableOpacity>)
}


export const $buttonTextStyle: TextStyle = {
  fontSize: typography.fontSize.medium,
  fontWeight: '500',
  color: palette.black
}

export const $buttonStyle: ViewStyle = {
  marginTop: spacing.lg,
  borderWidth: 1,
  borderRadius: $borderRadius,
  backgroundColor: palette.button,
  borderColor: palette.borderColor,
  paddingVertical: spacing.xs,
  alignItems: 'center',
};

export const $bottomButtonStyle: ViewStyle = {
  ...$buttonStyle,
  position: 'absolute',
  alignSelf: 'center',
  width: normalize(Dimensions.get('window').width - 36),
}






