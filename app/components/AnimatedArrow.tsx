import React, {useEffect, useRef, useState} from 'react';
import {Animated, StyleSheet} from 'react-native';
import {ImageSvg} from "../assets";

const AnimatedArrow = () => {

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
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }

  useEffect(() => {
    animate();
  }, []);

  return (
    <Animated.View style={[styles.container, {
      opacity: animatedValue,
      transform: [{
        rotateY: animatedValue.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: ['0deg', '180deg', '0deg']
        })
      }, {
        scale: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1]
        })
      }]
    }]}>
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
