import {Animated, Easing, Text, TextStyle, View, ViewStyle} from "react-native";
import {ImageSvg} from "../../../../assets";
import React, {useEffect, useRef} from "react";

export interface PressTamperAnimationProps {
  show: boolean;
}

export const PressTamperAnimation = ({show}: PressTamperAnimationProps) => {
  const {sequence, timing} = Animated;
  const handAnimation = useRef(new Animated.Value(0)).current;
  const springAnimation = useRef(new Animated.Value(0)).current;

  const animate = () => {
    sequence([
      timing(handAnimation, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
        easing: Easing.cubic,
      }),
      timing(handAnimation, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.elastic(1),
      }),
      timing(handAnimation, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
    ]).start(() => animate());
  }
  const animate2 = () => {
    sequence([
      timing(springAnimation, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
      timing(springAnimation, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.elastic(1),
      }),
      timing(springAnimation, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
    ]).start(() => animate2());
  }
  const animatedHandStyle = {
    transform: [{
      translateY: handAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 100]
      })
    }]
  };
  const animatedSpringStyle = {
    top: 20,
    translateY: springAnimation.interpolate({
      inputRange: [0.2, 1],
      outputRange: [1, 25]
    }),
    scaleY: springAnimation.interpolate({
      inputRange: [0.1, 1],
      outputRange: [1, 0.1]
    })
  }
  useEffect(() => {
    animate();
    animate2();
  }, []);

  if (!show) {
    return;
  }

  return <View style={{alignItems: 'center'}}>
    <Animated.View style={animatedHandStyle}>
      <ImageSvg.PressHand/>
    </Animated.View>
    <Animated.View style={animatedSpringStyle}>
      <ImageSvg.TamperSpring/>
    </Animated.View>
    <ImageSvg.TamperStage/>
  </View>
}
