import React, {memo} from 'react';
import {Login, SCREENS, Signup} from '../index';
import {useTranslation} from 'react-i18next';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {StyleSheet, Text, View, Pressable} from 'react-native';
import {palette, spacing, typography} from '../../theme';
import {
    $background,
    $rowCenter,
    $text,
    $textGray,
    $textSemiBold,
} from '../../shared/styles.ts';
import {useStore} from "../../store/app.store.ts";
import {Loader} from "../../components/Loader.tsx";
import useKeyboardListener from "../../hooks/useKeyboardListener.tsx";

// swipeEnabled
const Tab = createMaterialTopTabNavigator();

const MyTabBar = memo(({state, descriptors, navigation}: any) => {

    const {isKeyboardOpen} = useKeyboardListener();

    return (
        <View style={[styles.tabBarContainer, isKeyboardOpen ? {height: 0}: {}]}>
            {state.routes.map((route, index) => {
                const {options} = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                return (
                    <Pressable
                        key={index}
                        accessibilityRole="button"
                        accessibilityState={isFocused ? {selected: true} : {}}
                        accessibilityLabel={options.tabBarAccessibilityLabel}
                        testID={options.tabBarTestID}
                        onPress={onPress}
                        style={[
                            styles.tabButton,
                            isFocused ? styles.tabButtonFocused : styles.tabButtonNotFocused,
                        ]}
                    >
                        <Text
                            style={
                                isFocused
                                    ? styles.tabButtonTextFocused
                                    : styles.tabButtonTextNotFocused
                            }
                        >
                            {label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
});

export const AuthTabsView = () => {

    const {t} = useTranslation();

    const {isLoading} = useStore();

    if (isLoading) {
        return <Loader/>
    }

    return (
        <Tab.Navigator
            screenOptions={{
                swipeEnabled: false
            }}
            tabBar={(props) => <MyTabBar {...props} />}>
            <Tab.Screen name={t(SCREENS.Login)} component={Login}/>
            <Tab.Screen name={t(SCREENS.Signup)} component={Signup}/>
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tabBarContainer: {
        ...$background,
        ...$rowCenter,
        justifyContent: 'center',
    },
    tabButton: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: 10,
        marginHorizontal: spacing.sm,
        marginBottom: spacing.sm
    },
    tabButtonFocused: {
        backgroundColor: palette.green,
    },
    tabButtonNotFocused: {},
    tabButtonTextFocused: {
        fontSize: 14,
        fontFamily: typography.fontFamily.proRoundedRegular,
        ...$textSemiBold,
        color: palette.black,
    },
    tabButtonTextNotFocused: {
        fontSize: 14,
        fontFamily: typography.fontFamily.proRoundedRegular,
        color: palette.gray4,
    },
});
