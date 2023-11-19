import React from "react";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {ReportsScreen, SCREENS} from "../../../screens";
import {StackScreenOptions} from "../../options/StackScreenOptions";

export type ReportsNavigatorParamList = {
  [SCREENS.Reports]: undefined,
  [SCREENS.FullReport]: undefined,
  [SCREENS.FailuresReports]: undefined,
  [SCREENS.ArmDisarmReports]: undefined,
  [SCREENS.ZoneEventsReports]: undefined,
  [SCREENS.ZoneStatusReport]: undefined,
  [SCREENS.BatteryReport]: undefined,
  [SCREENS.RssiReport]: undefined,
}

const Stack = createNativeStackNavigator<ReportsNavigatorParamList>();

export const ReportsStack = () => {
  return (
    <Stack.Navigator screenOptions={StackScreenOptions} initialRouteName={SCREENS.Reports}>
      <Stack.Screen name={SCREENS.Reports} component={ReportsScreen}/>
    </Stack.Navigator>
  );
};
