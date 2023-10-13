import React from "react";
import {LoginScreen, SCREENS, SignupScreen} from "../../screens";
import {StatusBar, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View, Animated} from 'react-native';
import {TabView, SceneMap, TabBar} from 'react-native-tab-view';
import {palette} from "../../theme/themes";
import {useTranslation} from "react-i18next";
import {$borderRadius, $buttonTextStyle, $textStyle} from "../../shared/styles";
import {spacing} from "../../theme";

export type AuthStackParamList = {
  [SCREENS.Login]: undefined,
  [SCREENS.Signup]: undefined
}

const FirstRoute = () => <LoginScreen/>;
const SecondRoute = () => <SignupScreen/>;

export default class Auth extends React.Component {

  state = {
    index: 0,
    routes: [
      {key: 'first', title: SCREENS.Login},
      {key: 'second', title: SCREENS.Signup},
    ],
  };

  _handleIndexChange = (index: number) => {
    this.setState({index});
  };

  _renderTabBar = (props: any) => {
    const {t} = useTranslation();
    const inputRange = props.navigationState.routes.map((x, i) => i);
    return (
      <View style={styles.tabBar}>
        {props.navigationState.routes.map((route, i) => {
          const opacity = props.position.interpolate({
            inputRange,
            outputRange: inputRange.map((inputIndex: number) =>
              inputIndex === i ? 1 : 0.5
            ),
          });
          return (
            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => this.setState({index: i})}>
              <Animated.Text style={{...$textStyle, opacity}}>{t(route.title)}</Animated.Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  _renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  render() {
    return (<TabView
      style={{
        backgroundColor: palette.background,
      }}
      pagerStyle={{backgroundColor: palette.background}}
      sceneContainerStyle={{backgroundColor: palette.background}}
      tabBarPosition={'top'}
      navigationState={this.state}
      renderScene={this._renderScene}
      onIndexChange={this._handleIndexChange}
      renderTabBar={this._renderTabBar}
    />)
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    paddingTop: StatusBar.currentHeight,
    marginHorizontal: 80,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: palette.white,
    marginHorizontal: spacing.md,
    justifyContent: 'space-around',
    marginTop: 100,
    borderRadius: $borderRadius,
    padding: spacing.xs
  },
});
