import {ActivityIndicator, Text, TextStyle, View, ViewStyle} from "react-native";
import {palette} from "../theme/themes";
import {useTranslation} from "react-i18next";
import {spacing} from "../theme";
import {normalize} from "@rneui/themed";

interface LoaderProps {
  text?: string;
  textStyle?: TextStyle;
  style?: ViewStyle;
}

export const Loader = ({text, textStyle, style, ...other}: LoaderProps) => {
  const {t} = useTranslation()
  return (<View style={$center}>
    <ActivityIndicator
      size={40}
      color={palette.active
      }/>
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
  color: palette.white,
  fontSize: normalize(16),
  textAlign: 'center'
}
