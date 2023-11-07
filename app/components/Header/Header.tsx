import {PageTitle} from "../PageTitle";
import React from "react";
import {$background, $headerHeight, $screenPadding, $screenWithPadding} from "../../shared/styles";
import {StyleSheet, View} from "react-native";
import {HeaderBackButton} from "./HeaderBackButton";
import {spacing} from "../../theme";
import {$backButton} from "../../screens/OnBoarding/OnBoarding";
import {useTranslation} from "react-i18next";

export const Header = ({title}: any) => {
  const {t} = useTranslation();
  return (
    <View style={styles.header}>
      <View>
        <HeaderBackButton style={styles.headerButton}/>
      </View>
      <PageTitle style={styles.title} title={t(title)}/>
    </View>)
}

const styles = StyleSheet.create({
  header: {
    // ...$screenPadding,
    ...$background,
    flexDirection: 'column',
  },
  headerButton: {
    ...$backButton,
    paddingTop: 0,
    paddingLeft: 0,
    height: $headerHeight + 10,
  },
  title: {
    padding: spacing.md,
  }
})

