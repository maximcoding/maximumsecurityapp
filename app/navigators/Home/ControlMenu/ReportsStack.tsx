import React from "react";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {ReportsScreen, SCREENS} from "../../../screens";

export type ReportsNavigatorParamList = {
  [SCREENS.Reports]: undefined,
}

const Stack = createNativeStackNavigator<ReportsNavigatorParamList>();

export const ReportsStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}} initialRouteName={SCREENS.Reports}>
      <Stack.Screen name={SCREENS.Reports} component={ReportsScreen}/>
    </Stack.Navigator>
  );
};
