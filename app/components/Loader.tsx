import {ActivityIndicator, StyleSheet, Text, TextStyle, View, ViewStyle} from "react-native";
import {fontSize, palette} from "../theme";
import {useTranslation} from "react-i18next";
import {spacing} from "../theme";
import {normalize} from "@rneui/themed";
import {$columnCenter, $textBold, $textSmallWhite} from "../shared/styles";

interface LoaderProps {
  text?: string;
  showText?: boolean;
  size?: number;
  textStyle?: TextStyle;
  style?: ViewStyle;
}

export const Loader = ({text, showText = true, size, textStyle, style, ...other}: LoaderProps) => {
  const {t} = useTranslation()
  return (<View style={[{
    ...StyleSheet.absoluteFill as any,
    justifyContent: 'center',
    zIndex: 1111,
    alignItems: 'center',
    flexDirection: 'column',
  }, style]}>
    <ActivityIndicator
      animating={true}
      size={size || 40}
      color={palette.green}/>
    {showText && <Text style={$text}>{t(text || 'loading')}</Text>}
  </View>)
}
const $text: TextStyle = {
  ...$textSmallWhite,
  letterSpacing: 1.2,
  padding: spacing.md,
  textAlign: 'center'
}
