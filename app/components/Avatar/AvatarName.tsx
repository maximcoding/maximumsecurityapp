import {Avatar} from "./Avatar";
import {StyleSheet, Text, View} from "react-native";
import React from "react";
import {$screenPadding} from "../../shared/styles";
import {fontSize, palette, spacing} from "../../theme";
import {useStore} from "../../store";
import {useTranslation} from "react-i18next";

export const AvatarName = () => {

  const {email, name} = useStore(state => state.userProfile);
  const {t} = useTranslation();

  return (<View style={styles.leftContent}>
    <Avatar/>
    <View style={styles.text}>
      <Text style={styles.welcomeTxt}>{t('welcome')}</Text>
      <Text style={styles.name}>{name || email}</Text>
    </View>
  </View>)
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    ...$screenPadding,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  text: {
    flexDirection: 'column',
    paddingLeft: spacing.sm
  },
  welcomeTxt: {
    color: palette.white,
    fontSize: fontSize.mini
  },
  name: {
    color: palette.white,
    fontSize: fontSize.small
  }
})
