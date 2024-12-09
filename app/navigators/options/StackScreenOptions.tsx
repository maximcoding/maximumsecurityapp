import React from "react";
import {palette, spacing} from "../../theme";
import {$headerHeight, $headerTitle, $screenWithPadding} from "../../shared/styles";
import {BackButton} from "../../components/Buttons/BackButton";
import {HeaderTitle} from "../../components/Titles/HeaderTitle";

const StackScreenOptions: any = (props: any) => ({
    ...props,
    headerShown: false,
    headerShadowVisible: false, // removed bottom border
    headerBackTitleVisible: false,
    headerBackTitleStyle: {
        display: 'none',
    },
    headerTitleStyle: {},
    headerStyle: {},
    headerTitle: () => null,
    headerBackImage: () => null,
});

const StackScreenWithHeaderOptions: any = (props: any) => ({
    ...StackScreenOptions(props),
    headerShown: true, // mandatory
    headerStyle: {
        height: $headerHeight,
        backgroundColor: palette.transparent,
        borderBottomWidth: 0,
    },
})

const StackScreenWithBackButtonOptions = (props: any) => {
    return {
        ...StackScreenOptions(props),
        headerShown: true, // mandatory
        headerShadowVisible: false, // removed bottom border
        headerBackTitleVisible: false,
        headerTitleAlign: 'center',
        headerTitleStyle: $headerTitle,
        headerTintColor: palette.white,
        headerStyle: {
            // height: $headerHeight,
            backgroundColor: palette.transparent,
            borderBottomWidth: 0
        },
        headerTitle: () => {
        },
        headerBackImage: () => <BackButton showTitle={false} {...props}/>
    }
}

export const StackScreenWithBackButtonHeaderTitleOptions = (props) => {
    const title = props?.route?.name;
    return {
        ...StackScreenWithBackButtonOptions(props),
        headerStyle: {
            backgroundColor: palette.transparent,
            borderBottomWidth: 0
        },
        // headerLeft: (props) => <BackButton {...props} onPress={() => props.navigation.goBack()}
        //                               style={{paddingLeft: 0, padding: spacing.sm}}/>,
        headerLeft: () => <BackButton onPress={() => props.navigation.goBack()}
                                      style={{padding: spacing.sm, ...$screenWithPadding}}/>,
        headerTitle: (props) => <HeaderTitle {...props} title={title}/>
    }
}

const StackTransparentScreenWithHeaderOptions = (props) => ({
    ...StackScreenWithHeaderOptions(props),
    cardStyle: {
        backgroundColor: palette.transparent,
        opacity: 0.9
    },
});

const StackModalScreenOptions: any = (props: any) => {
    return {
        headerShown: false,
        presentation: 'modal',
        gestureEnabled: true,
        cardShadowEnabled: true,
        modalBackgroundOpacity: 1,
        detachPreviousScreen: false, // previous screen to be seen through the active screen
        contentStyle: {backgroundColor: palette.black},
        cardOverlayEnabled: false,
        // cardOverlay: () => (),
        // presentation: "transparentModal",
        unmountOnBlur: false,
        headerTitleStyle: {
            display: 'none',
        },
        cardStyle: {
            marginTop: 20,
            backgroundColor: 'transparent'
        },
    }
};

export {
    StackScreenOptions,
    StackScreenWithHeaderOptions,
    StackScreenWithBackButtonOptions,
    StackTransparentScreenWithHeaderOptions,
    StackModalScreenOptions,
    HalfStackModalScreenOptions
}


const HalfStackModalScreenOptions: any = (props: any) => {
    return {
        headerShown: false,
        presentation: 'modal',
        gestureEnabled: true,
        cardShadowEnabled: true,
        modalBackgroundOpacity: 1,
        detachPreviousScreen: false, // previous screen to be seen through the active screen
        contentStyle: {backgroundColor: palette.black},
        cardOverlayEnabled: false,
        // cardOverlay: () => (),
        // presentation: "transparentModal",
        unmountOnBlur: false,
        headerTitleStyle: {
            display: 'none',
        },
        cardStyle: {
            top: 500,
            backgroundColor: 'transparent'
        },
    }
};
