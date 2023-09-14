import React from "react";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {ReportsScreen, SCREENS} from "../screens";

export type ReportsNavigatorParamList = {
  [SCREENS.ReportsList]: undefined,
}

const Stack = createNativeStackNavigator<ReportsNavigatorParamList>();
export const ReportsNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}} initialRouteName={SCREENS.ReportsList}>
      <Stack.Screen name={SCREENS.ReportsList} component={ReportsScreen}/>
    </Stack.Navigator>
  );
};
