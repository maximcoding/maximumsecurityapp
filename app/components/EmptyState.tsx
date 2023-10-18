import React from "react";
import {Pressable, Text, TextStyle, View, ViewStyle} from "react-native";
import {Button} from "./Button/Button";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {palette} from "../theme/themes";
import {useTranslation} from "react-i18next";
import {spacing} from "../theme";
import {$borderRadius, $subtitleStyle} from "../shared/styles";


export interface ScreenEmptyProps {
  style?: ViewStyle;
  title: string;
  subTitle?: string;
  onPress: () => void;
  children?: any;
}


export const EmptyState: React.FC<ScreenEmptyProps> = ({style, title, subTitle, onPress}) => {
  const {t} = useTranslation()
  return (<View style={[$style, style]}>
    <Text style={$title}>{t(title || 'add item')}</Text>
    <Button onPress={onPress} style={$buttonStyle}>
      <Icon
        style={$icon}
        type={IconType.SimpleLineIcons}
        name={'plus'}
        size={30}
        color={palette.textDark}
      />
    </Button>
    {subTitle && <Text style={$subTitle}>{t(subTitle)}</Text>}
  </View>)
}

const $style: ViewStyle = {
  flex: 1,
  alignItems: 'center',
  justifyContent: "center",
};

const $title: TextStyle = {
  fontWeight: '400',
  fontSize: 16,
  color: palette.title,
  paddingVertical: spacing.md,
}

const $subTitle: TextStyle = {
  padding: spacing.md,
  ...$subtitleStyle,
}

const $icon: TextStyle = {
  color: palette.borderColor,
}

const $buttonStyle: ViewStyle = {
  borderRadius: $borderRadius,
  alignSelf: 'center',
  alignItems: 'center',
  borderWidth: 3,
  borderColor: palette.borderColor,
  backgroundColor: palette.background,
  paddingHorizontal: spacing.md,
  paddingVertical: spacing.md,
}
