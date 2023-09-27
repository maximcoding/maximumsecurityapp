import React from 'react';
import {AppStack} from './app/navigators';
import './app/i18n';
import {withTranslation} from 'react-i18next';
import {SafeAreaView, ViewStyle} from "react-native";
import "react-native-devsettings/withAsyncStorage";

function App() {
  return (
    <SafeAreaView style={root$}>
      <AppStack/>
    </SafeAreaView>
  );
}

export default withTranslation()(App);


const root$: ViewStyle = {flex: 1}
