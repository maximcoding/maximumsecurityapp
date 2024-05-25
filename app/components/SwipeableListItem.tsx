import React from 'react';
import {Animated, StyleSheet, TouchableOpacity} from 'react-native';
import {Swipeable} from 'react-native-gesture-handler';
import {useTranslation} from "react-i18next";
import {palette} from "../theme";

const SwipeableListItem = ({item, onSwipeFromLeft, children}) => {

    const {t} = useTranslation();
    const renderRightActions = (progress, dragX) => {
        const trans = dragX.interpolate({
            inputRange: [0, 50, 100, 101],
            outputRange: [0, 0, 0, 1],
        });

        return (
            <TouchableOpacity onPress={onSwipeFromLeft}>
                <Animated.View style={[styles.rightAction, {transform: [{translateX: trans}]}]}>
                    <Animated.Text style={styles.actionText}>{t('remove')}</Animated.Text>
                </Animated.View>
            </TouchableOpacity>
        );
    };

    return (
        <Swipeable renderRightActions={renderRightActions}>
            {children}
        </Swipeable>
    );
};

export default SwipeableListItem;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 50,
    },
    rightAction: {
        backgroundColor: 'red',
        justifyContent: 'center',
        flex: 1,
        alignItems: 'flex-end',
        paddingRight: 0,
    },
    actionText: {
        color: 'white',
        fontWeight: '600',
        padding: 20,
    },
});
