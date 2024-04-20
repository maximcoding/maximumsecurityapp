import PagesView from "../../components/PagesView/PagesView";
import * as React from "react";
import {Quick} from "./Pages/Quick";
import {Convenient} from "./Pages/Convenient";
import {Realtime} from "./Pages/Realtime";
import {Wifi} from "./Pages/Wifi";


import {SCREENS} from "../index";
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
import {useIsFirstTimeOpen} from "../../hooks/useIsFirstTimeOpen";
import {fontSize, spacing} from "../../theme";
import {$headerHeight} from "../../shared/styles";

export type OnBoardingParamList = {
    [SCREENS.OnBoardingPages]: undefined
    [SCREENS.Quick]: undefined
    [SCREENS.Convenient]: undefined
    [SCREENS.RealTime]: undefined
    [SCREENS.Wifi]: undefined
    [SCREENS.AddBattery]: undefined
    [SCREENS.EthernetCable]: undefined
}
const Stack = createStackNavigator<OnBoardingParamList>();


export const OnBoardingStack = (props) => {

    const {handleOnBoardingDone} = useIsFirstTimeOpen();

    useEffect(() => {
        DeviceEventEmitter.addListener(DeviceEventName.BoardingDone, () => {
            handleOnBoardingDone();
        });
        return () => DeviceEventEmitter.removeAllListeners(DeviceEventName.BoardingDone)
    }, []);

    return (<Stack.Navigator screenOptions={OnBoardingOptions}>
        <Stack.Screen name={SCREENS.OnBoardingPages} component={OnBoardingPages}/>
    </Stack.Navigator>)
}

export const handlePageBack = () => DeviceEventEmitter.emit(DeviceEventName.GoPageBack);

const OnBoardingPages = (props) => {

    const [count, setCount] = useState<number>(0);

    useEffect(() => {
        DeviceEventEmitter.addListener(DeviceEventName.GoPageBack, () => setCount(Math.random()));
        return () => DeviceEventEmitter.removeAllListeners(DeviceEventName.GoPageBack)
    }, []);

    const goBack = () => {
        props.navigation.goBack();
    }

    const handleLastPage = () => DeviceEventEmitter.emit(DeviceEventName.BoardingDone);

    const pages = [{
        header: <Header
            containerStyle={{
                minHeight: $headerHeight,
                borderBottomWidth: 0
            }}
            leftComponent={<BackButton onPress={goBack}/>}
            centerComponent={<PageTitle title={'quick'} style={{
                top: spacing.md,
                fontSize: fontSize.xxlarge
            }}/>}/>,
        component: <Quick/>,
    }, {
        header: <Header
            containerStyle={{
                minHeight: $headerHeight,
                borderBottomWidth: 0
            }}
            leftComponent={<BackButton onPress={handlePageBack}/>}
                        centerComponent={<PageTitle title={'convenient'} style={{
                            top: spacing.md,
                            fontSize: fontSize.xxlarge
                        }}/>}/>,
        component: <Convenient/>,
    },
        {
            header: <Header
                containerStyle={{
                    minHeight: $headerHeight,
                    borderBottomWidth: 0
                }}
                leftComponent={<BackButton onPress={handlePageBack}/>}
                centerComponent={<PageTitle title={'realTime'} style={{
                    top: spacing.md,
                    fontSize: fontSize.xxlarge
                }}/>}/>,
            component: <Realtime/>
        },
        {
            header: <Header
                containerStyle={{
                    minHeight: $headerHeight,
                    borderBottomWidth: 0,
                }}
                leftComponent={<BackButton onPress={handlePageBack}/>}
                centerComponent={<PageTitle
                    style={{
                        fontSize: fontSize.large
                    }}
                    title={'wifiConnection'}/>}/>,
            component: <Wifi/>
        },
        {
            header: <Header
                containerStyle={{
                    minHeight: $headerHeight,
                    borderBottomWidth: 0
                }}
                leftComponent={<BackButton onPress={handlePageBack}/>}
                centerComponent={<PageTitle
                    style={{
                        fontSize: fontSize.large
                    }}
                    title={'addBattery'}/>}/>,
            component: <AddBattery/>
        },
        {
            header: <Header
                containerStyle={{
                    minHeight: $headerHeight,
                    borderBottomWidth: 0
                }}
                leftComponent={<BackButton onPress={handlePageBack}/>}
                centerComponent={<PageTitle
                    style={{
                        fontSize: fontSize.large
                    }}
                    title={'ethernetCable'}/>}/>,
            component: <EthernetCable/>
        },
    ];
    return (<PagesView
        goBack={count}
        showScrollIndicator={false}
        scrollEnabled={false}
        onLastPage={handleLastPage}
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
