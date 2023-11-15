import React, {useEffect, useState} from "react";
import {Login, SCREENS, Signup} from "../../screens";
import {
  TouchableOpacity,
  View,
  Animated,
  ViewStyle,
  TextStyle, Keyboard
} from 'react-native';
import {TabView, SceneMap} from 'react-native-tab-view';
import {palette} from "../../theme/themes";
import {useTranslation} from "react-i18next";
import {$background, $borderRadius, $screen, $screenCenter, $screenWithPadding, $textStyle} from "../../shared/styles";
import {spacing} from "../../theme";
import {Header} from "../../components/Header/Header";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {useStore} from "../../store";
import {Loader} from "../../components/Loader";
import LinearGradient from "react-native-linear-gradient";
import {ImageSvg} from "../../assets";

export type AuthTabsScreen = {
  [SCREENS.Login]: undefined,
  [SCREENS.Signup]: undefined
}

export const Auth = (props) => {

  const [isFirstTimeOpen, setIsFirstTimeOpen] = useState(false);
  const {isLoading} = useStore(state => state);

  useEffect(() => {
    return () => {
      Keyboard.removeAllListeners('keyboardDidShow');
    };
  }, []);

  useEffect(() => {
    AsyncStorage.getItem('isFirstTimeOpen')
      .then(res => setIsFirstTimeOpen('no' !== res));
  }, []);

  if (isLoading) {
    return (<View style={$screen}><Loader/></View>)
  }

  return <AuthTabs {...props} isFirstTimeOpen={isFirstTimeOpen}/>
}

class AuthTabs extends React.Component<any, any> {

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

    return (
      <View style={{flexDirection: 'column'}}>
        <View style={$tabBar}>
          {props.navigationState.routes.map((route, i) => {
            return (<TouchableOpacity
                key={i}
                style={this._isSelected(i) ? $activeButtonTab : $buttonTab}
                onPress={() => this.setState({index: i})}>
                <Animated.Text style={this._isSelected(i) ? $activeText : $text}>{t(route.title)}</Animated.Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  _renderScene = SceneMap({
    first: (props) => <Login/>,
    second: (props) => <Signup/>,
  });


  render() {
    return (
      <View style={$screen}>
        <Header title={this.props.isFirstTimeOpen && this.state.index === 0 ? 'welcomeBack' : 'registration'}/>
        <View style={$screen}>
          <TabView
            pagerStyle={$background}
            sceneContainerStyle={$background}
            tabBarPosition={'top'}
            navigationState={this.state}
            renderScene={this._renderScene}
            onIndexChange={this._handleIndexChange}
            renderTabBar={this._renderTabBar}
          />
        </View>
      </View>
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
  maxWidth: 100
};

const $activeButtonTab: TextStyle = {
  ...$buttonTab,
  backgroundColor: palette.active
};

