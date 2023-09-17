import {Screen} from "./Screen";
import {ActivityIndicator, Text, TextStyle, ViewStyle} from "react-native";
import {palette} from "../theme/themes";
import {useTranslation} from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {spacing} from "../theme";

interface LoaderProps {
  text?: string;
  textStyle?: TextStyle;
  style?: ViewStyle;
}

export const Loader = ({text, textStyle, style, ...other}: LoaderProps) => {
  const {t} = useTranslation()
  return (<Screen>
    <ActivityIndicator/>
    <Text style={$text}>{t(text || 'processing')}</Text>
  </Screen>)
}

const $text: TextStyle = {
  padding: spacing.md,
  color: palette.text,
  fontSize: 16,
  textAlign: 'center'
}

AsyncStorage.clear();
