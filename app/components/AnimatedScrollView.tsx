import {$background} from "../shared/styles";
import {Animated, Dimensions, useWindowDimensions} from "react-native";
import {forwardRef, ReactNode, Ref, useRef, useState} from "react";

export interface AnimatedScrollViewProps {
  onScroll: any;
  onScrollEnd: any;
  children?: ReactNode;
  pagingEnabled?: boolean;
  scrollEnabled?: boolean;
  showScrollIndicator?: boolean;
}

export const AnimatedScrollView = forwardRef((props: AnimatedScrollViewProps, ref: Ref<any>) => {
  const {
    onScroll,
    onScrollEnd,
    children,
    pagingEnabled = true,
    scrollEnabled = true,
    showScrollIndicator = true,
    ...other
  } = props;


  return (<Animated.ScrollView
    ref={ref}
    horizontal
    pagingEnabled={pagingEnabled}
    scrollEnabled={scrollEnabled}
    showsHorizontalScrollIndicator={showScrollIndicator}
    scrollEventThrottle={16}
    style={$background}
    onScroll={onScroll}
    onMomentumScrollEnd={onScrollEnd}
    {...other}
  >
    {children}
  </Animated.ScrollView>)
});

