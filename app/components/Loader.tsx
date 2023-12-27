import {ActivityIndicator, Text, TextStyle, View, ViewStyle} from "react-native";
import {palette} from "../theme";
import {useTranslation} from "react-i18next";
import {spacing} from "../theme";
import {normalize} from "@rneui/themed";
import {$columnCenter} from "../shared/styles";

interface LoaderProps {
  text?: string;
  textStyle?: TextStyle;
  style?: ViewStyle;
}

export const Loader = ({text, textStyle, style, ...other}: LoaderProps) => {
  const {t} = useTranslation()
  return (<View style={$columnCenter}>
    <ActivityIndicator
      size={40}
      color={palette.green
      }/>
    <Text style={$text}>{t(text || 'loading')}</Text>
  </View>)
}


const $text: TextStyle = {
  padding: spacing.md,
  color: palette.white,
  fontSize: normalize(16),
  textAlign: 'center'
}
