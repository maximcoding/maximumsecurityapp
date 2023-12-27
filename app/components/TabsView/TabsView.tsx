import {useTranslation} from "react-i18next";
import React, {useState} from "react";
import {SceneMap, TabView} from "react-native-tab-view";
import {Loader} from "../Loader";
import {$background, $textSmallGray} from "../../shared/styles";
import {createScene} from "../../utils/TabsUtils";
import {TabButtons, TabButtonProps} from "../Buttons/TabButtons";
import {TextStyle, useWindowDimensions, View, ViewStyle} from "react-native";
import {palette, spacing} from "../../theme";
import {NavigationState} from "react-native-tab-view/lib/typescript/src/types";

export type TabScreenProps = {
  key: any,
  title?: string,
  component: any,
};
export type TabsViewProps = {
  tabProps?: TabButtonProps;
  tabScreens: TabScreenProps[],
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
  marginTop: spacing.md,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
};
const $buttonStyle: ViewStyle = {
  flex: 1,
  alignItems: 'center',
  marginHorizontal: spacing.md,
  paddingVertical: spacing.xxxs,
  minWidth: 73,
  maxWidth: 90,
};
const $activeButtonStyle: TextStyle = {
  ...$buttonStyle,
  borderBottomWidth: 0,
  paddingVertical: spacing.xxs + 2,
  paddingHorizontal: spacing.sm,
  borderRadius: 8,
  backgroundColor: palette.green,
};
