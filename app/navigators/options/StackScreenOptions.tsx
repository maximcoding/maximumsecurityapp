import React from "react";
import {palette, spacing} from "../../theme";
import {$headerHeight, $headerTitle, $screenWithPadding} from "../../shared/styles";
import {BackButton} from "../../components/Buttons/BackButton";
import {HeaderTitle} from "../../components/Titles/HeaderTitle";

type ScreenProps = {
    route?: { name?: string };
    navigation?: any;
};

// Base Stack Screen Options
const baseStackScreenOptions = (props: any) => ({
    ...props,
    headerShown: false,
    headerShadowVisible: false,  // removed bottom border
    headerBackTitleVisible: false,
    headerBackTitleStyle: {display: 'none'},
    headerTitle: () => null,
    headerBackImage: () => null,
});

// Stack Screen with Header
const stackScreenWithHeaderOptions = (props: any) => ({
    ...baseStackScreenOptions(props),
    headerShown: true, // mandatory
    headerStyle: {
        backgroundColor: palette.transparent,
        borderBottomWidth: 0,
    },
});

// Stack Screen with Back Button
const stackScreenWithBackButtonOptions = (props: any) => ({
    ...stackScreenWithHeaderOptions(props),
    headerShadowVisible: false,
    headerBackTitleVisible: false,
    headerTitleAlign: 'center',
    headerTintColor: palette.white,
    // headerBackImage: () => <BackButton showTitle={false} {...props} />,
    headerStyle: {
        backgroundColor: palette.transparent,
        borderBottomWidth: 0,
    },
    headerLeft: () => (
        <BackButton
            onPress={() => props.navigation.goBack()}
            style={{padding: spacing.sm}}
        />
    ),
});

// Stack Screen with Back Button and Header Title
export const StackScreenWithBackButtonHeaderTitleOptions = (props: ScreenProps) => {
    const title = props?.route?.name;
    return {
        ...stackScreenWithBackButtonOptions(props),
        headerTitle: () => <HeaderTitle title={title}/>,
    };
};

// Stack Screen without Header
export const StackScreenWithoutHeaderOptions = (props: ScreenProps) => ({
    ...stackScreenWithBackButtonOptions(props),
    headerStyle: {
        backgroundColor: palette.transparent,
        borderBottomWidth: 0,
    },
});

// Stack Transparent Screen with Header
const stackTransparentScreenWithHeaderOptions = (props: any) => ({
    ...stackScreenWithHeaderOptions(props),
    cardStyle: {
        backgroundColor: palette.transparent,
        opacity: 0.9,
    },
});

// Common Modal Screen Options
const modalScreenOptions = {
    headerShown: false,
    presentation: 'modal',
    gestureEnabled: true,
    cardShadowEnabled: true,
    modalBackgroundOpacity: 1,
    detachPreviousScreen: false,
    contentStyle: {backgroundColor: palette.black},
    cardOverlayEnabled: false,
    headerTitleStyle: {display: 'none'},
};

// Stack Modal Screen Options
const stackModalScreenOptions = (props: any) => ({
    ...modalScreenOptions,
    cardStyle: {
        marginTop: 20,
        backgroundColor: 'transparent',
    },
});

// Half Stack Modal Screen Options
const halfStackModalScreenOptions = (props: any) => ({
    ...modalScreenOptions,
    cardStyle: {
        top: 500,
        backgroundColor: 'transparent',
    },
});

const noHeaderOptions = {headerShown: false};
// Exports
export {
    baseStackScreenOptions as StackScreenOptions,
    stackScreenWithHeaderOptions as StackScreenWithHeaderOptions,
    stackScreenWithBackButtonOptions as StackScreenWithBackButtonOptions,
    stackTransparentScreenWithHeaderOptions as StackTransparentScreenWithHeaderOptions,
    stackModalScreenOptions as StackModalScreenOptions,
    halfStackModalScreenOptions as HalfStackModalScreenOptions,
    noHeaderOptions,
};
