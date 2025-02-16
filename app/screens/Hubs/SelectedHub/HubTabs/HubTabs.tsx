import {fontSize, palette, spacing} from "../../../../theme";
import {$background, $textSmallGray} from "../../../../shared/styles";
import {AllDevices} from "./AllDevices/AllDevices";
import {Partitions} from "./Partitions";
import React, {useState} from "react";
import {TextStyle, ViewStyle} from "react-native";
import {SCREENS} from "../../../index";
import {SceneMap, TabView} from "react-native-tab-view";
import {TabButtonProps, TabButtons} from "../../../../components/Buttons/TabButtons.tsx";
import {Loader} from "../../../../components/Loader.tsx";
import {NavigationState} from "@react-navigation/native";
import {createScene} from "../../../../utils/TabsUtils.ts";

export type TabScreenProps = {
    key: any,
    title?: string,
    component: any,
};
export type TabsViewProps = {
    tabProps?: TabButtonProps;
    tabScreens: TabScreenProps[],
    onTabChange?: () => any;
}


export const TabsView = ({
                             tabProps,
                             tabScreens,
                         }: TabsViewProps) => {

    const [routes] = useState(tabScreens);
    const [index, setIndex] = useState(0);
    const onIndexChange = i => setIndex(i);

    const renderLazyPlaceholder = ({route}) => <Loader text={'loading'}/>;

    const extractRoutes = (props) => (props.navigationState as NavigationState<any>).routes;

    const renderTabBar = (props) => (<TabButtons
        routes={extractRoutes(props)}
        selectedIndex={index}
        tabBarStyle={$tabBarStyle}
        buttonStyle={$buttonStyle}
        buttonStyleText={$text}
        activeButtonStyle={$activeButtonStyle}
        activeButtonTextStyle={$activeText}
        {...tabProps}
        onPress={onIndexChange}/>)

    return (
        <TabView
            animationEnabled={true}
            swipeEnabled={false}
            renderTabBar={renderTabBar}
            renderScene={SceneMap(createScene(tabScreens))}
            onIndexChange={onIndexChange}
            navigationState={{index, routes}}
            renderLazyPlaceholder={renderLazyPlaceholder}
            pagerStyle={$background}
            sceneContainerStyle={$background}
            tabBarPosition={'top'}
            lazy
        />
    )
}

export const HubTabs = (props) => {

    const tabScreens = [
        {
            key: 'first',
            title: SCREENS.AllDevices,
            component: AllDevices
        },
        {
            key: 'second',
            title: SCREENS.Partitions,
            component: Partitions
        },
    ];


    const styles = {
        tabBarStyle: $tabBarStyle,
        buttonStyle: $buttonStyle,
        buttonStyleText: $text,
        activeButtonTextStyle: $activeText,
        activeButtonStyle: $activeButtonStyle
    }

    return (
        <TabsView
            tabProps={{
                ...props,
                ...styles,
            }}
            tabScreens={tabScreens}/>)
}


const $text: TextStyle = {
    ...$textSmallGray,
    fontSize: fontSize.normal,
    letterSpacing: 0.37,
    color: palette.gray2
};
const $activeText: TextStyle = {
    ...$text,
    color: palette.white
};
const $tabBarStyle: ViewStyle = {
    alignItems: 'center',
    justifyContent: 'center',
};
const $buttonStyle: ViewStyle = {
    marginHorizontal: spacing.lg,
    paddingVertical: spacing.xxxs,
};
const $activeButtonStyle: TextStyle = {
    ...$buttonStyle,
    borderBottomWidth: 1,
    borderColor: palette.white
};
