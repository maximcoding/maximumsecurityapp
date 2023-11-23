import {useTranslation} from "react-i18next";
import React, {ReactNode, useState} from "react";
import {SceneMap, TabView} from "react-native-tab-view";
import {Loader} from "../../components/Loader";
import {Screen} from "../../components/Screen/Screen";
import {$background, $textSmallGray} from "../../shared/styles";
import {createScene} from "../../utils/TabsUtils";
import {TabButton, TabButtonProps} from "../../components/Buttons/TabButton";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";
import {palette, spacing} from "../../theme";

export type TabScreenProps = {
  key: any,
  title?: string,
  component: any,
};
export type TabsViewProps = {
  tabProps?: TabButtonProps;
  tabScreens: TabScreenProps[],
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
  marginTop: spacing.xs,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
};
const $buttonStyle: ViewStyle = {
  flex: 1,
  alignItems: 'center',
  marginHorizontal: spacing.md,
  paddingVertical: spacing.xxxs,
  maxWidth: 90
};
const $activeButtonStyle: TextStyle = {
  ...$buttonStyle,
  borderBottomWidth: 0,
  paddingVertical: spacing.xxs + 2,
  paddingHorizontal: spacing.sm,
  borderRadius: 8,
  backgroundColor: palette.green,
};

export const TabsView = ({tabProps, tabScreens}: TabsViewProps) => {

  const {t} = useTranslation();
  const [routes, setRoutes] = useState(tabScreens);
  const [index, setIndex] = useState(0);

  const onIndexChange = i => setIndex(i);

  const renderLazyPlaceholder = ({route}) => <Loader text={'loading'}/>;

  const renderTabBar = (props) => (<TabButton
    t={t}
    tabBarStyle={$tabBarStyle}
    buttonStyle={$buttonStyle}
    buttonStyleText={$text}
    activeButtonStyle={$activeButtonStyle}
    activeButtonTextStyle={$activeText}
    {...props}
    {...tabProps}
    selectedIndex={index}
    onPress={onIndexChange}/>)

  return (
    <Screen style={$background}>
      <TabView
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
    </Screen>
  )
}

