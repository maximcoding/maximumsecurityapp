import React, {useEffect, useRef, useState} from 'react';
import {Animated, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Swipeable} from "react-native-gesture-handler";
import {spacing} from "../theme";
import {isRTL} from "../i18n";


export interface SwipeListItemProps {
    children: any;
    swipeContent: any;
    onOpen?: (props?: any) => any;
    onClose?: (props?: any) => any;

}

const SwipeListItem = ({children, swipeContent, onOpen, onClose}: SwipeListItemProps) => {

    const swipeableRef = useRef(null);


    const autoClose = () => {
        setTimeout(() => {
            if (swipeableRef.current) {
                swipeableRef.current.close();
            }
        }, 1500);

    };
    const handleOpen = () => {
        onOpen && onOpen();
        autoClose();
    }
    const handleClose = () => {
        onClose && onClose()
    }
    const renderActions = () => {
        return (<Animated.View style={[styles.swipeContent]}>
                {swipeContent}
            </Animated.View>
        );
    };

    return (
        <Swipeable
            ref={swipeableRef}
            onSwipeableOpen={handleOpen}
            onSwipeableClose={handleClose}
            friction={2} // Slow down the swipe animation
            overshootFriction={8} // Slow down the overshoot effect
            renderLeftActions={() => isRTL ? renderActions() : null}
            renderRightActions={() => isRTL ? null : renderActions()}>
            {children}
        </Swipeable>
    );
};

export default SwipeListItem;

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        marginTop: 50,
    },
    swipeContent: {
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingHorizontal: spacing.md,
    },
});
