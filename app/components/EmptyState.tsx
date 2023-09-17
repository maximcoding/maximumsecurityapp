import React from "react";
import {Pressable, Text, TextStyle, View, ViewStyle} from "react-native";
import {Button} from "./Button/Button";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {palette} from "../theme/themes";
import {useTranslation} from "react-i18next";
import {spacing} from "../theme";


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
    {subTitle && <Text style={$subTitle}>{t(subTitle)}</Text>}
    <Button onPress={onPress} style={$buttonStyle}>
      <Icon
        style={$icon}
        type={IconType.SimpleLineIcons}
        name={'plus'}
        size={30}
        color={palette.text2}
      />
    </Button>
  </View>)
}

const $style: ViewStyle = {
  flex: 1,
  alignItems: 'center',
  justifyContent: "center",
};

const $title: TextStyle = {
  fontWeight: '500',
  fontSize: 22,
  color: palette.title,
  paddingVertical: spacing.md,
}

const $subTitle: TextStyle = {
  fontWeight: '300',
  fontSize: 14,
  color: palette.title,
}

const $icon: ViewStyle = {}

const $buttonStyle: ViewStyle = {
  borderRadius: 50,
  alignSelf: 'center',
  alignItems: 'center',
  backgroundColor: palette.borderColor,
  paddingHorizontal: spacing.md,
  paddingVertical: spacing.md,
}
