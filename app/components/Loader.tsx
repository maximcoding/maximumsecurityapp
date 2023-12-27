import {ActivityIndicator, StyleSheet, Text, TextStyle, View, ViewStyle} from "react-native";
import {palette} from "../theme";
import {useTranslation} from "react-i18next";
import {spacing} from "../theme";
import {normalize} from "@rneui/themed";
import {$columnCenter, $textSmallWhite} from "../shared/styles";

interface LoaderProps {
  text?: string;
  textStyle?: TextStyle;
  style?: ViewStyle;
}

export const Loader = ({text, textStyle, style, ...other}: LoaderProps) => {
  const {t} = useTranslation()
  return (<View style={{
    ...StyleSheet.absoluteFill as any,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  }}>
    <ActivityIndicator
      animating={true}
      size={40}
      color={palette.green}/>
    <Text style={$text}>{t(text || 'loading')}</Text>
  </View>)
}
const $text: TextStyle = {
  ...$textSmallWhite,
  padding: spacing.md,
  textAlign: 'center'
}
