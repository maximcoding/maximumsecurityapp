import React, {useEffect, useRef, useState} from 'react';
import {Animated, StyleSheet, ViewStyle} from 'react-native';
import {ImageSvg} from "../../assets";
import delay = Animated.delay;

type AnimatedArrowProps = {
  style?: ViewStyle | ViewStyle[];
}

const AnimatedArrow = ({style}: AnimatedArrowProps) => {

  const {sequence, timing, Value} = Animated;
  const animatedValue = useRef(new Value(0)).current;

  const animate = () => {
    sequence([
      timing(animatedValue, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      timing(animatedValue, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
    ]).start(() => animate());
  }

  useEffect(() => {
    animate();
  }, []);

  return (
    <Animated.View style={[styles.container, {
      opacity: animatedValue,
      transform: [{
        scale: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1]
        })
      }]
    }, style]}>
      <ImageSvg.Arrow/>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 170
  },
});


export default AnimatedArrow;
