import React, {ReactNode, useEffect, useRef, useState} from 'react';
import {
  Animated,
  StyleSheet,
  View,
  useWindowDimensions,
  Dimensions,
  DeviceEventEmitter
} from 'react-native';
import {PageIndicator} from 'react-native-page-indicator';
import {palette} from "../../theme/themes";
import {Button} from "../Button/Button";
import {useTranslation} from "react-i18next";
import {$screenPadding} from "../../shared/styles";
import {DeviceEventName} from "../../hooks/useDeviceEmitter";
import {ScreenX} from "../ScreenX";

export type PagesViewProps = {
  pages: any;
  goBack?: number;
  goForward?: number;
  showBackButton?: boolean;
  showContinue?: boolean;
  showPrevious?: boolean;
  scrollEnabled?: boolean;
  showScrollIndicator?: boolean
}


const PagesView = (props: PagesViewProps) => {
  const {
    pages = [],
    goBack = 0,
    goForward = 0,
    showContinue = true,
    showPrevious = true,
    scrollEnabled = true,
    showScrollIndicator = true,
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
    if (goBack) {
      handlePrevious();
    }
  }, [goBack]);

  useEffect(() => {
    if (goForward) {
      handleContinue();
    }
  }, [goForward])

  const handleContinue = () => {
    if (currentPageIndex === pages.length - 1) {
      DeviceEventEmitter.emit(DeviceEventName.BoardingDone);
    }
    const next = currentPageIndex + 1;
    scrollToPage(next)
    setCurrentPageIndex(next);
  };

  const handlePrevious = () => {
    if (currentPageIndex === 0) {
      return;
    }
    let prev = currentPageIndex - 1;
    scrollToPage(prev);
    setCurrentPageIndex(prev);
  }

  if (!pages || !pages.length) return null;

  return (
    <ScreenX preset={'scroll'}>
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
          <View key={index} style={{...styles.page, width}}>
            {page}
          </View>
        ))}
      </Animated.ScrollView>
      <View style={styles.buttons}>
        {showContinue && <Button onPress={handleContinue} title={t('continue')}/>}
        {showPrevious && <Button disabled={currentPageIndex === 0} onPress={handlePrevious} title="Previous"/>}
      </View>
      <PageIndicator
        style={styles.indicator}
        variant={'beads'}
        color={palette.white}
        activeColor={palette.active}
        count={pages.length}
        current={animatedCurrent}
      />
    </ScreenX>);
};

const styles = StyleSheet.create({
  page: $screenPadding,
  buttons: $screenPadding,
  indicator: {
    height: 60,
  },
})

export default PagesView;
