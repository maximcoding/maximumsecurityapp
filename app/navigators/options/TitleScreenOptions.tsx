import {$headerTitle} from "../../shared/styles.ts";
import {palette, spacing} from "../../theme";
import {BackButton} from "../../components/Buttons/BackButton.tsx";
import {HeaderTitle} from "../../components/Titles/HeaderTitle.tsx";
import React from "react";
import {responsiveSize} from "../../utils/responsive.ts";

export const TitleScreenOptions = (props, hubName?: string, t?: any) => {
    const paramsTitle = props?.route?.params?.title
    const breadcrumbs = props?.route?.params?.breadcrumbs;
    const routeName = t ? t(props?.route?.name) : props?.route?.name;
    const fullRouteName = hubName ? (hubName?.length > 10 ? hubName?.slice(0, 9) + '...' : hubName) + ' | ' + routeName : routeName;
    const title = paramsTitle || fullRouteName;

    return {
        ...props,
        headerShown: true, // mandatory
        headerShadowVisible: false, // removed bottom border
        headerBackTitleVisible: false,
        headerBackVisible: false,
        headerTitleAlign: 'center',
        headerTitleStyle: $headerTitle,
        headerTintColor: palette.white,
        headerLeft: () => <BackButton onPress={() => props.navigation.goBack()}
                                      style={{
                                          padding: spacing.sm,
                                          right: spacing.xxs
                                      }}/>,
        headerTitle: (p) => <HeaderTitle style={{
            paddingHorizontal: spacing.xxs,
            // top: breadcrumbs ? 25: 0,
            height: responsiveSize(50)
        }} title={title} breadcrumbs={breadcrumbs}/>,
    }
}
