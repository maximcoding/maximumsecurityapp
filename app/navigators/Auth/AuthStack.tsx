import React, {useEffect, useState} from "react";
import {Login, NAVIGATIONS, SCREENS, Signup} from "../../screens";
import {
  TouchableOpacity,
  View,
  Animated,
  ViewStyle,
  TextStyle,
} from 'react-native';
import {TabView, SceneMap} from 'react-native-tab-view';
import {palette} from "../../theme";
import {useTranslation} from "react-i18next";
import {
  $background,
  $borderRadius,
  $headerHeight,
  $headerTitle,
  $screen,
  $textStyle
} from "../../shared/styles";
import {spacing} from "../../theme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {useStore} from "../../store";
import {Loader} from "../../components/Loader";
import {ScreenX} from "../../components";
import {BackButton} from "../../components/Header/BackButton";
import {createStackNavigator} from "@react-navigation/stack";
import {Screen} from "../../components/Screen";

export type AuthTabsScreen = {
  [SCREENS.Login]: undefined,
  [SCREENS.Signup]: undefined
}


// <Header
//   leftComponent={<BackButton onPress={handlePageBack}/>}
//   centerComponent={<PageTitle
//     title={this.props.isFirstTimeOpen && this.state.index === 0 ? 'welcomeBack' : 'registration'}/>}
// />


const Stack = createStackNavigator<any>();

export const AuthStack = () => {
  return <Stack.Navigator screenOptions={AuthOptions} initialRouteName={NAVIGATIONS.AuthStack}>
    <Stack.Screen name={NAVIGATIONS.AuthStack} component={AuthScreen}/>
  </Stack.Navigator>
}

export const AuthOptions = (props: any) => {
  return {
    ...props,
    headerShown: true, // mandatory
    headerShadowVisible: false, // removed bottom border
    headerBackTitleVisible: false,
    headerTitleAlign: 'center',
    headerTitleStyle: $headerTitle,
    headerTintColor: palette.white,
    headerStyle: {
      height: $headerHeight,
      backgroundColor: palette.black,
      borderBottomWidth: 0,
    },
    headerBackImage: () => (<BackButton showTitle={true} {...props}/>),
  }
}

export const AuthScreen = (props) => {

  const [isFirstTimeOpen, setIsFirstTimeOpen] = useState(false);
  const {t} = useTranslation();
  const {isLoading} = useStore();
  const {navigation} = props;

  React.useEffect(() => {
    navigation.setOptions({title: t(isFirstTimeOpen ? 'registration' : 'welcomeBack')});
  }, [navigation]);

  useEffect(() => {
    AsyncStorage.getItem('isFirstTimeOpen')
      .then(res => setIsFirstTimeOpen('no' !== res));
  }, []);

  if (isLoading) {
    return (<View style={$screen}><Loader/></View>)
  }

  return (<AuthTabs {...props} isFirstTimeOpen={isFirstTimeOpen}/>)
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

    const handlePressTab = (i) => this.setState({index: i});

    return (
      <View style={$tabBar}>
        {props.navigationState.routes.map((route, i) => {
          return (<TouchableOpacity
              key={i}
              style={this._isSelected(i) ? $activeButtonTab : $buttonTab}
              onPress={() => handlePressTab(i)}>
              <Animated.Text style={this._isSelected(i) ? $activeText : $text}>{t(route.title)}</Animated.Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  _renderScene = SceneMap({
    first: Login,
    second: Signup,
  });


  render() {
    return (
      <Screen style={$background}>
        <TabView
          pagerStyle={$background}
          sceneContainerStyle={$background}
          tabBarPosition={'top'}
          navigationState={this.state}
          renderScene={this._renderScene}
          onIndexChange={this._handleIndexChange}
          renderTabBar={this._renderTabBar}
        />
      </Screen>
    )
  }
}


const $text: TextStyle = {
  ...$textStyle,
  color: palette.white
}

const $activeText: TextStyle = {
  ...$text,
  color: palette.black
};

const $tabBar: ViewStyle = {
  marginTop: spacing.xs,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
};

const $buttonTab: ViewStyle = {
  flex: 1,
  alignItems: 'center',
  backgroundColor: palette.black,
  borderRadius: $borderRadius,
  marginHorizontal: spacing.md,
  padding: spacing.xs,
  maxWidth: 80
};

const $activeButtonTab: TextStyle = {
  ...$buttonTab,
  backgroundColor: palette.green
};

