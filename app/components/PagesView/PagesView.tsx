import React, {ReactNode, useEffect, useRef, useState} from 'react';
import {Animated, StyleSheet, View, useWindowDimensions, Dimensions, ViewStyle} from 'react-native';
import {PageIndicator} from 'react-native-page-indicator';
import {palette} from "../../theme/themes";
import {Button} from "../Button/Button";
import {Grid, Row} from "react-native-easy-grid";
import {Screen} from "../Screen";
import {PageBack} from "./PageBack";
import {$screen} from "../../shared/styles";
import {useTranslation} from "react-i18next";

export interface PagesViewProps {
  pages: any;
  goNext?: boolean;
  goPrevious?: boolean;
  onLastPage: () => any;
  showBackButton?: boolean,
  showContinue?: boolean
  scrollEnabled?: boolean;
  showScrollIndicator?: boolean
}


const PagesView = (props: PagesViewProps) => {
  const {
    onLastPage,
    pages = [],
    showBackButton = true,
    showContinue = true,
    scrollEnabled = true,
    showScrollIndicator = true,
    goNext,
    goPrevious
  } = props;
  const {t} = useTranslation();
  const {width} = useWindowDimensions();
  let scrollX = useRef(new Animated.Value(0)).current;
  const animatedCurrent = useRef(Animated.divide(scrollX, width)).current;
  const animatedScrollViewRef = useRef(null);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const scrollToPage = (index) => {
    animatedScrollViewRef?.current?.scrollTo({
      x: index * Dimensions.get('window').width,
      y: 0,
      animated: true,
    });
  };

  useEffect(() => {
    if (goPrevious) {
      handlePrev();
    }
  }, [goPrevious])

  useEffect(() => {
    if (goNext) {
      handleNext();
    }
  }, [goNext])

  const handleNext = () => {
    if (currentPageIndex === pages.length - 1) {
      onLastPage();
    }
    const next = currentPageIndex + 1;
    scrollToPage(next)
    setCurrentPageIndex(next);
  }

  const handlePrev = () => {
    if (currentPageIndex === 0) {
      return;
    }
    let prev = currentPageIndex - 1;
    scrollToPage(prev);
    setCurrentPageIndex(prev);
  }

  if (!pages || !pages.length) return null;

  return (
    <Screen>
      <Grid style={styles.root}>
        {showBackButton && <Row size={1}>
          <PageBack
            disabled={currentPageIndex === 0}
            onPress={handlePrev}/>
        </Row>}
        <Row size={8}>
          <Animated.ScrollView
            ref={animatedScrollViewRef}
            horizontal
            pagingEnabled={true}
            scrollEnabled={scrollEnabled}
            showsHorizontalScrollIndicator={showScrollIndicator}
            scrollEventThrottle={16}
            onScroll={Animated.event([{nativeEvent: {contentOffset: {x: scrollX}}}], {useNativeDriver: true})}
            onMomentumScrollEnd={(event) => {
              const scrollPosition = event.nativeEvent.contentOffset.x;
              const newPageIndex = Math.floor(scrollPosition / width);
              setCurrentPageIndex(newPageIndex);
            }}
          >
            {pages.map((page: ReactNode, index) => (
              <View key={index} style={{...$pageStyle, width}}>
                {page}
              </View>
            ))}
          </Animated.ScrollView>
        </Row>
        {showContinue && <Row size={1} style={$screen}>
          <Button onPress={handleNext} title={t('continue')}/>
        </Row>}
        {/*<Row size={1} style={$screen}>*/}
        {/*  <Button disabled={currentPageIndex === 0} onPress={handlePrev} title="Previous"/>*/}
        {/*</Row>*/}
        <Row size={1} style={$indicatorWrapper}>
          <PageIndicator
            variant={'beads'}
            color={palette.white}
            activeColor={palette.active}
            count={pages.length}
            current={animatedCurrent}
          />
        </Row>
      </Grid>
    </Screen>
  );
};

const $indicatorWrapper: ViewStyle = {
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  maxHeight: 40,
};

const $pageStyle: ViewStyle = {
  // backgroundColor: 'red',
  alignItems: 'center',
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: palette.background,
  },
});

export default PagesView;
