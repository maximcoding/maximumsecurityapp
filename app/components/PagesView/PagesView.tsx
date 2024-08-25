import React, {ReactNode, useEffect, useRef, useState} from 'react';
import {
    Animated,
    StyleSheet,
    View,
    useWindowDimensions,
} from 'react-native';
import {PageIndicator} from 'react-native-page-indicator';
import {palette} from "../../theme";
import {Button} from "../Buttons/Button";
import {useTranslation} from "react-i18next";
import {$background, $screenPadding} from "../../shared/styles";
import {ScreenX} from "../Screen/ScreenX";
import {AnimatedScrollView} from "../AnimatedScrollView";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {isRTL} from "../../i18n";

export type PagesViewProps = {
    pages: { header?: ReactNode, component: any }[];
    onLastPage?: () => any,
    goBack?: number;
    showScrollIndicator?: boolean,
    scrollEnabled?: boolean,
    goForward?: number;
    showContinue?: boolean;
    showPrevious?: boolean;
}


const PagesView = (props: PagesViewProps) => {
    const {
        pages = [],
        onLastPage,
        goBack = 0,
        goForward = 0,
        showContinue = true,
        showPrevious = true,
    } = props;

    const {t} = useTranslation();
    const {width} = useWindowDimensions();
    const {isKeyboardOpen} = useKeyboardListener();
    const scrollViewRef = useRef(null);

    const scrollX = useRef(new Animated.Value(0)).current;

    const [currentIndex, setCurrentIndex] = useState(0);

    const scrollToPage = (index) => {
        scrollViewRef?.current?.scrollTo({
            x: index * width,
            y: 0,
            animated: true,
        });
    };

    useEffect(() => {
        if (pages.length) {
            setTimeout(() => {
                handlePrevious();
            }, 0);
        }
    }, [pages]);

    const handlePrevious = () => {
        if (currentIndex === 0) {
            return;
        }
        const prev = currentIndex - 1;
        setCurrentIndex(prev);
        scrollToPage(prev);
    }

    const handleNext = () => {
        if (currentIndex === pages.length - 1) {
            return onLastPage();
        }
        const next = currentIndex + 1;
        setCurrentIndex(next);
        scrollToPage(next);
    };

    useEffect(() => {
        if (goBack) {
            handlePrevious();
        }
    }, [goBack]);

    useEffect(() => {
        if (goForward) {
            handleNext();
        }
    }, [goForward]);

    const scrollEnd = () => (event) => {
        const scrollPosition = event.nativeEvent.contentOffset.x;
        const index = Math.floor(scrollPosition / width);
        setCurrentIndex(index);
    };

    if (!pages || !pages.length) return null;

    const currentIndicator = useRef(Animated.divide(scrollX, width))?.current;
    return (
        <ScreenX preset={'scroll'} contentContainerStyle={{flex: 1}} safeAreaEdges={["top", "bottom"]}>

            {pages[currentIndex]?.header}

            <AnimatedScrollView
                showScrollIndicator={props.showScrollIndicator}
                scrollEnabled={props.scrollEnabled}
                ref={scrollViewRef}
                onScroll={Animated.event([{nativeEvent: {contentOffset: {x: scrollX}}}], {useNativeDriver: true})}
                onScrollEnd={scrollEnd}>
                {pages.map(({component}, index) => (
                    <View key={index} style={{...styles.page, width}}>
                        {component}
                    </View>
                ))}
            </AnimatedScrollView>

            <View style={styles.buttons}>
                {showContinue && <Button onPress={handleNext} title={t('continue')}/>}
                {showPrevious && <Button disabled={currentIndex === 0} onPress={handlePrevious} title="Previous"/>}
            </View>

            <PageIndicator
                style={[styles.indicator, isKeyboardOpen && {display: 'none'}]}
                variant={'beads'}
                color={palette.white}
                activeColor={palette.green}
                count={pages.length}
                current={currentIndicator}
            />
        </ScreenX>);
};

export const $indicatorStyle = {
    height: 80,
    ...$background,
};
const styles = StyleSheet.create({
    page: $screenPadding,
    buttons: {
        ...$background,
        ...$screenPadding,
    },
    indicator: $indicatorStyle,
})

export default PagesView;
