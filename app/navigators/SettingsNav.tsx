import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {SCREENS, SettingsScreen} from "../screens"
import {createStackNavigator} from "@react-navigation/stack";
import {DevicesNavigatorParamList} from "./DevicesNav";
import {$headerTitleStyle} from "../shared/styles";
import {palette} from "../theme/themes";

export type SettingsNavigatorParamList = {
  [SCREENS.Settings]: undefined
}

const headerOptions: any = {
  headerShown: true,
  headerTitleStyle: {
    ...$headerTitleStyle,
  },
  headerStyle: {
    backgroundColor: palette.background,
  },
};

const Stack = createNativeStackNavigator<SettingsNavigatorParamList>()
export const SettingsNav = () => {

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}
                     initialRouteName={SCREENS.Settings}>
      <Stack.Screen name={SCREENS.Settings} component={SettingsScreen}/>
    </Stack.Navigator>
  )
}


const RootStack = createStackNavigator();

export type DevicesNavigatorProps<T extends keyof DevicesNavigatorParamList> = NativeStackScreenProps<DevicesNavigatorParamList, T>


