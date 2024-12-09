import {Animated, Easing, StyleSheet} from "react-native";
import React, {useEffect, useRef} from "react";
import {useIsFirstTimeOpen} from "../../hooks/useIsFirstTimeOpen.tsx";
import {StatusDot, StatusEnum} from "../StatusDot.tsx";

export const StatusSpinningCircle = () => {
    const {sequence, timing, Value} = Animated;
    const {isFirstTimeOpen} = useIsFirstTimeOpen();
    const animatedRotate = useRef(new Value(0)).current;

    const interpolateRotating = animatedRotate.interpolate({
        inputRange: [0, 1],
        outputRange: ["0deg", "360deg"],
    });

    const animatedStyle = {
        transform: [{
            rotateZ: interpolateRotating
        }]
    };

    const animate = () => {
        sequence([
            timing(animatedRotate, {
                toValue: 1,
                duration: 2000,
                useNativeDriver: true,
                easing: Easing.bezier(0.86, 0.0, 0.07, 1.0)
            })
        ]).start();
    }

    useEffect(() => {
        if (isFirstTimeOpen) {
            animate();
        }
    }, [isFirstTimeOpen]);

    return (
        <Animated.View style={[styles.animatedView, animatedStyle]}>
            <StatusDot status={StatusEnum.Online}/>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    animatedView: {
        borderRadius: 50,
        position: 'absolute',
        zIndex: 1,
        height: 50,
        width: 50,
    }
});
