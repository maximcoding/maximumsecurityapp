import React from "react";
import {Login, SCREENS, Signup} from "../../screens";
import {
  TouchableOpacity,
  View,
  Animated,
  ViewStyle,
  TextStyle
} from 'react-native';
import {TabView, SceneMap} from 'react-native-tab-view';
import {palette} from "../../theme/themes";
import {useTranslation} from "react-i18next";
import {$background, $borderRadius, $screen, $screenCenter, $textStyle} from "../../shared/styles";
import {spacing} from "../../theme";
import {Grid, Row} from "react-native-easy-grid";
import {Header} from "../../components/Header";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {KeyboardView} from "../../components/KeyboardView";

export type AuthStackParamList = {
  [SCREENS.Login]: undefined,
  [SCREENS.Signup]: undefined
}

const FirstRoute = () => <Login/>;
const SecondRoute = () => <Signup/>;
const isFirstTimeOpen = AsyncStorage.getItem('app-storage');

export default class Auth extends React.Component<any, any> {

  state: any = {
    index: 0,
    routes: [
      {key: 'first', title: SCREENS.Login},
      {key: 'second', title: SCREENS.Signup},
    ],
  };

  _isSelected = (i) => i === this.state.index;
  _handleIndexChange = (index: number) => this.setState({index});

  _renderTabBar = (props: any) => {
    const {t} = useTranslation();
    return (<View style={$tabBar}>
      {props.navigationState.routes.map((route, i) => {
        return (<TouchableOpacity
            key={i}
            style={this._isSelected(i) ? $activeButtonTab : $buttonTab}
            onPress={() => this.setState({index: i})}>
            <Animated.Text style={this._isSelected(i) ? $activeText : $text}>{t(route.title)}</Animated.Text>
          </TouchableOpacity>
        );
      })}
    </View>);
  };

  _renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });


  render() {
    return (
      <KeyboardView>
        <Grid>
          <Row size={15} style={$background}>
            <Header
              title={isFirstTimeOpen ? 'registration' : 'welcomeBack'}/>
          </Row>
          <Row size={85}>
            <TabView
              style={$background}
              pagerStyle={$background}
              sceneContainerStyle={$background}
              tabBarPosition={'top'}
              navigationState={this.state}
              renderScene={this._renderScene}
              onIndexChange={this._handleIndexChange}
              renderTabBar={this._renderTabBar}
            />
          </Row>
        </Grid>
      </KeyboardView>
    )
  }
}


const $text: TextStyle = {
  ...$textStyle,
  color: palette.text
}

const $activeText: TextStyle = {
  ...$text,
  color: palette.background
};

const $tabBar: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
};

const $buttonTab: ViewStyle = {
  flex: 1,
  alignItems: 'center',
  backgroundColor: palette.background,
  borderRadius: $borderRadius,
  marginHorizontal: spacing.md,
  padding: spacing.xs,
  maxWidth: 90
};

const $activeButtonTab: TextStyle = {
  ...$buttonTab,
  backgroundColor: palette.active
};

