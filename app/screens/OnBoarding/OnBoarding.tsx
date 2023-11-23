import PagesView from "../../components/PagesView/PagesView";
import * as React from "react";
import {Quick} from "./Pages/Quick";
import {Convenient} from "./Pages/Convenient";
import {Realtime} from "./Pages/Realtime";
import {Wifi} from "./Pages/Wifi";
import {Languages} from "../Languages";


import {NAVIGATIONS, SCREENS} from "../index";
import {createStackNavigator} from "@react-navigation/stack";
import {useEffect, useState} from "react";
import {DeviceEventEmitter, TextStyle} from "react-native";
import {DeviceEventName} from "../../hooks/useDeviceEmitter";
import {StackScreenOptions} from "../../navigators/options/StackScreenOptions";
import Header from "../../components/Header/Header";
import {BackButton} from "../../components/Buttons/BackButton";
import {PageTitle} from "../../components/Titles/PageTitle";
import {AddBattery} from "./Pages/AddBattery";
import {EthernetCable} from "./Pages/EthernetCable";

export type OnBoardingStackList = {
  [NAVIGATIONS.RoomsStack]: undefined
  [NAVIGATIONS.HubsStack]: undefined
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


  return (<Stack.Navigator screenOptions={OnBoardingOptions} initialRouteName={SCREENS.OnBoarding}>
    <Stack.Screen name={SCREENS.OnBoarding} component={OnBoarding}/>
  </Stack.Navigator>)
}

export const handlePageBack = () => DeviceEventEmitter.emit(DeviceEventName.GoPageBack);

const OnBoarding = () => {

  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    DeviceEventEmitter.addListener(DeviceEventName.GoPageBack, () => {
      setCount(Math.random());
    });
    return () => {
      DeviceEventEmitter.removeAllListeners(DeviceEventName.GoPageBack)
    };
  }, []);

  const pages = [{
    header: <Header/>,
    component: <Languages/>,
  },
    {
      header: <Header
        leftComponent={<BackButton onPress={handlePageBack}/>}
        centerComponent={<PageTitle title={'quick'}/>}/>,
      component: <Quick/>,
    }, {
      header: <Header
        leftComponent={<BackButton onPress={handlePageBack}/>}
        centerComponent={<PageTitle title={'convenient'}/>}/>,
      component: <Convenient/>,
    },
    {
      header: <Header
        leftComponent={<BackButton onPress={handlePageBack}/>}
        centerComponent={<PageTitle title={'realTime'}/>}/>,
      component: <Realtime/>
    },
    {
      header: <Header
        leftComponent={<BackButton onPress={handlePageBack}/>}
        centerComponent={<PageTitle title={'wifiConnection'}/>}/>,
      component: <Wifi/>
    },
    {
      header: <Header
        leftComponent={<BackButton onPress={handlePageBack}/>}
        centerComponent={<PageTitle title={'addBattery'}/>}/>,
      component: <AddBattery/>
    },
    {
      header: <Header
        leftComponent={<BackButton onPress={handlePageBack}/>}
        centerComponent={<PageTitle title={'ethernetCable'}/>}/>,
      component: <EthernetCable/>
    },
  ];
  return (<PagesView
    goBack={count}
    showPrevious={false}
    pages={pages}/>)
}

export const OnBoardingOptions = (props: any) => {
  return {
    ...StackScreenOptions(props),
    headerShown: false, // mandatory
    headerShadowVisible: false, // removed bottom border
    headerBackTitleVisible: false,
    headerBackTitleStyle: {
      display: 'none',
    },
    headerBackImage: () => null,
    headerTitle: () => null,
    headerLeft: () => null
  }
}

export const $backButton: TextStyle = {
  flexDirection: 'column',
  justifyContent: 'flex-end',
  alignItems: 'center',
}
