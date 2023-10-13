import React, {ReactNode, useRef} from 'react';
import {Animated, StyleSheet, View, useWindowDimensions} from 'react-native';
import {PageIndicator} from 'react-native-page-indicator';
import {palette} from "../theme/themes";
import {spacing} from "../theme";
import {$bottomButtonStyle, Button} from "./Button/Button";

export interface PagesViewProps {
  screens: any
}

const PagesView = ({screens = []}: PagesViewProps) => {

  const {width, height} = useWindowDimensions();
  const scrollX = useRef(new Animated.Value(0)).current;
  const animatedCurrent = useRef(Animated.divide(scrollX, width)).current;

  const handleContinue = () => {
  }

  if (!screens || !screens.length) return null;

  return (
    <View style={styles.root}>
      <Animated.ScrollView
        horizontal={true}
        pagingEnabled={true}
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event([{nativeEvent: {contentOffset: {x: scrollX}}}], {useNativeDriver: true})}>
        {screens.map((screen: ReactNode, index: number) => (
          <View key={index} style={[styles.page, {width, height}]}>{screen}</View>
        ))}
      </Animated.ScrollView>

      <Button
        style={styles.continueButton}
        onPress={handleContinue}
        title={'continue'}/>

      <PageIndicator
        variant={'beads'}
        color={palette.white}
        activeColor={palette.active}
        style={styles.pageIndicator}
        count={screens.length}
        current={animatedCurrent}
      />
    </View>
  );
};


const styles = StyleSheet.create({
  root: {
    backgroundColor: palette.background,
  },
  page: {
    paddingTop: spacing.xxl
  },
  continueButton: {
    bottom: 100,
    ...$bottomButtonStyle,
  },
  pageIndicator: {
    left: 20,
    right: 20,
    bottom: 50,
    position: 'absolute',
  },
});

export default PagesView;
