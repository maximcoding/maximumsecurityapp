import {useTranslation} from "react-i18next";


import React, {ReactNode, useRef, useState} from 'react';
import {Animated, StyleSheet, Text, View, useWindowDimensions, Dimensions} from 'react-native';
import {PageIndicator} from 'react-native-page-indicator';
import {palette} from "../theme/themes";
import {Screen} from "./Screen";
import {spacing} from "../theme";

export interface PagesViewProps {
  screens: any
}

const PagesView = ({screens = []}: PagesViewProps) => {

  const {t} = useTranslation();
  const {width, height} = useWindowDimensions();
  const scrollX = useRef(new Animated.Value(0)).current;
  const animatedCurrent = useRef(Animated.divide(scrollX, width)).current;

  if (!screens || !screens.length) return null;

  return (
    <Screen style={styles.root}>
      <Animated.ScrollView
        horizontal={true}
        pagingEnabled={true}
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event([{nativeEvent: {contentOffset: {x: scrollX}}}], {
          useNativeDriver: true,
        })}
      >
        {screens.map((screen: ReactNode, index: number) => (
          <View key={index} style={[styles.page, {width, height}]}>
            {screen}
          </View>
        ))}
      </Animated.ScrollView>
      <PageIndicator
        variant={'beads'}
        color={palette.white}
        activeColor={palette.active}
        style={styles.pageIndicator}
        count={screens.length}
        current={animatedCurrent}
      />
    </Screen>
  );
};


const styles = StyleSheet.create({
  root: {
    backgroundColor: palette.background,
  },
  page: {
    paddingTop: spacing.xxl
  },
  pageIndicator: {
    left: 20,
    right: 20,
    bottom: 50,
    position: 'absolute',
  },
});

export default PagesView;
