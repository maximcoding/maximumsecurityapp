import {PageTitle} from "../PageTitle";
import React from "react";
import {$background, $headerHeight} from "../../shared/styles";
import {StyleSheet, View} from "react-native";
import {useTranslation} from "react-i18next";
import {HeaderBackButton} from "./HeaderBackButton";

export const Header = ({title}: any) => {
  const {t} = useTranslation();
  return (
    <View style={styles.header}>
      <View style={styles.headerButton}>
        <HeaderBackButton/>
      </View>
      <PageTitle style={styles.title} title={t(title)}/>
    </View>)
}

const styles = StyleSheet.create({
  header: {
    ...$background,
    marginTop: 10,
    height: $headerHeight,
    flexDirection: 'row',
    alignContent: 'center',
  },
  headerButton: {
    position: 'absolute',
    zIndex: 1,
  },
  title: {
    flex: 1,
  }
})

