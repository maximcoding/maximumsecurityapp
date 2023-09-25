import {ActivityIndicator, Text, TextStyle, View, ViewStyle} from "react-native";
import {palette} from "../theme/themes";
import {useTranslation} from "react-i18next";
import {spacing} from "../theme";

interface LoaderProps {
  text?: string;
  textStyle?: TextStyle;
  style?: ViewStyle;
}

export const Loader = ({text, textStyle, style, ...other}: LoaderProps) => {
  const {t} = useTranslation()
  return (<View style={$center}>
    <ActivityIndicator/>
    <Text style={$text}>{t(text || 'loading')}</Text>
  </View>)
}

const $center: ViewStyle = {
  flex: 1,
  flexDirection: "column",
  alignItems: 'center',
  justifyContent: 'center'
};

const $text: TextStyle = {
  padding: spacing.md,
  color: palette.text,
  fontSize: 16,
  textAlign: 'center'
}
