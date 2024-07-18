import {useTranslation} from "react-i18next";
import React, {useState} from "react";
import {SceneMap, TabView} from "react-native-tab-view";
import {Loader} from "../Loader";
import {$background, $borderRadius, $textSmallGray} from "../../shared/styles";
import {createScene} from "../../utils/TabsUtils";
import {TabButtons, TabButtonProps} from "../Buttons/TabButtons";
import {TextStyle, useWindowDimensions, View, ViewStyle} from "react-native";
import {palette, spacing} from "../../theme";
import {NavigationState} from "react-native-tab-view/lib/typescript/src/types";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import {useStore} from "../../store/app.store";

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

    const {isKeyboardOpen} = useKeyboardListener();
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


const $text: TextStyle = {
    ...$textSmallGray,
    color: palette.white
};
const $activeText: TextStyle = {
    ...$text,
    color: palette.black
};
const $tabBarStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg
};
const $buttonStyle: ViewStyle = {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    minWidth: 80,
    maxWidth: 100,
};
const $activeButtonStyle: TextStyle = {
    ...$buttonStyle,
    borderBottomWidth: 0,
    borderRadius: $borderRadius,
    backgroundColor: palette.green,
};
