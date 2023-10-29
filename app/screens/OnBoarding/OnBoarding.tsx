import PagesView from "../../components/PagesView/PagesView";
import * as React from "react";
import {Quick} from "./Pages/Quick";
import {Convenient} from "./Pages/Convenient";
import {Realtime} from "./Pages/Realtime";
import {Wifi} from "./Pages/Wifi";
import {Languages} from "../Languages";


import {NAVIGATIONS, SCREENS} from "../index";
import {createStackNavigator} from "@react-navigation/stack";
import {StackScreenWithBackOptions} from "../../navigators/options/StackScreenOptions";
import {HeaderBackButton} from "../../components/Header/HeaderBackButton";
import {useEffect, useState} from "react";
import {DeviceEventEmitter, TextStyle} from "react-native";
import {DeviceEventName} from "../../hooks/useDeviceEmitter";
import {$headerHeight} from "../../shared/styles";

export type OnBoardingStackList = {
  [NAVIGATIONS.RoomsStack]: undefined
  [NAVIGATIONS.DevicesStack]: undefined
  [NAVIGATIONS.NotificationStack]: undefined
  [NAVIGATIONS.SettingsStack]: undefined
}

export type HomeStackParamList = {
  [SCREENS.OnBoarding]: undefined
  [SCREENS.Languages]: undefined
  [SCREENS.Quick]: undefined
  [SCREENS.Convenient]: undefined
  [SCREENS.RealTime]: undefined
  [SCREENS.Wifi]: undefined
}
const Stack = createStackNavigator<HomeStackParamList>();


export const OnBoardingStack = (props) => {

  useEffect(() => {
    DeviceEventEmitter.addListener(DeviceEventName.BoardingDone, () => {
      if (props.onDone) {
        props.onDone();
      }
    });
    return () => {
      DeviceEventEmitter.removeAllListeners(DeviceEventName.BoardingDone)
    };
  }, []);


  return (<Stack.Navigator screenOptions={StackScreenWithBackOptions} initialRouteName={SCREENS.OnBoarding}>
    <Stack.Screen name={SCREENS.OnBoarding} options={OnBoardingOptions} component={OnBoardingScreen}/>
  </Stack.Navigator>)
}


const OnBoardingScreen = () => {

  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    DeviceEventEmitter.addListener(DeviceEventName.GoPageBack, () => {
      setCount(Math.random());
    });
    return () => {
      DeviceEventEmitter.removeAllListeners(DeviceEventName.GoPageBack)
    };
  }, []);

  const pages = [<Languages/>,
    <Quick/>,
    <Convenient/>,
    <Realtime/>,
    <Wifi/>
  ];
  return (<PagesView
    goBack={count}
    showPrevious={false}
    pages={pages}/>)
}

export const OnBoardingOptions = (props: any) => {
  const {navigation, route} = props;
  const handleGoBackScreen = () => DeviceEventEmitter.emit(DeviceEventName.GoPageBack);
  const BackButton = () => <HeaderBackButton
    style={$backButton}
    onPress={handleGoBackScreen}/>
  return {
    headerShown: true,
    headerLeft: () => <BackButton/>
  }
}

export const $backButton: TextStyle = {
  flexDirection: 'column',
  height: $headerHeight + 20,
  justifyContent: 'flex-end',
  alignItems: 'center',
}
