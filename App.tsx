import React from 'react';
import {SafeAreaView, ViewStyle} from "react-native";
import {withTranslation} from 'react-i18next';
import {AppStack} from './app/navigators';
import './app/i18n';
import './app/services/listeners'


function App() {
  return (
    <SafeAreaView style={root$}>
      <AppStack/>
    </SafeAreaView>
  );
}

export default withTranslation()(App);


const root$: ViewStyle = {flex: 1}
