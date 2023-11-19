import {Dimensions, Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {$screenPadding} from "../shared/styles";
import {Avatar} from "./Avatar";
import {fontSize, palette, spacing} from "../theme";
import React from "react";
import {useTranslation} from "react-i18next";
import {useStore} from "../store";
import {SandwichButton} from "./SandwichButton";

export const AvatarHeader = () => {
  const {userProfile} = useStore();
  const {email, name} = userProfile;
  const {t} = useTranslation();

  return (<View style={styles.container}>
    <View style={styles.leftContent}>
      <Avatar/>
      <View style={styles.text}>
        <Text style={styles.welcomeTxt}>{t('welcome')}</Text>
        <Text style={styles.name}>{name || email}</Text>
      </View>
    </View>
    <SandwichButton/>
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
    alignItems: 'center', flex: 1
  },
  text: {
    flexDirection: 'column',
    paddingLeft: spacing.sm
  },
  welcomeTxt: {
    color: palette.white,
    fontSize: fontSize.tiny
  },
  name: {
    color: palette.white,
    fontSize: fontSize.small
  }
})
