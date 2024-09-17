import {Animated, Easing, StyleSheet, View} from "react-native";
import React, {useEffect, useRef} from "react";
import {palette} from "../../theme";
import {useIsFirstTimeOpen} from "../../hooks/useIsFirstTimeOpen.tsx";

export const StatusCircle = () => {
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
            <View style={styles.circle}></View>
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
    },
    circle: {
        backgroundColor: palette.green,
        position: 'absolute',
        bottom: 0,
        right: 2,
        borderRadius: 20,
        height: 10,
        width: 10
    },
});
