import {$glowingShadow} from "../../shared/styles";
import {Animated, ViewStyle} from "react-native";
import {useEffect, useRef} from "react";

export type AnimatedOpacityProps = {
  children: any;
  style?: ViewStyle | ViewStyle[];
}
export const AnimatedGlowingShadow = ({style, children}: AnimatedOpacityProps) => {

  const {sequence, timing, Value} = Animated;

  const animatedValue = useRef(new Value(1)).current;

  const animate = () => {
    sequence([
      timing(animatedValue, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      timing(animatedValue, {
        toValue: 20,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => animate());
  }

  useEffect(() => {
    animate();
  }, []);

  return (<Animated.View style={[$glowingShadow, style, {elevation: animatedValue}]}>{children}
  </Animated.View>)
}
