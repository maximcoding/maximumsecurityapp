import React from 'react';
import {SafeAreaView, ViewStyle} from "react-native";
import {withTranslation} from 'react-i18next';
import {AppStack} from './app/navigators';
import './app/i18n';
import AsyncStorage from "@react-native-async-storage/async-storage";

// AsyncStorage.clear();

export const REACT_APP_VERSION = require('./package.json').version;

function App(props) {

    return (
        <SafeAreaView style={root$}>
            <AppStack {...props}/>
        </SafeAreaView>
    );
}

export default withTranslation()(App);


const root$: ViewStyle = {flex: 1}
