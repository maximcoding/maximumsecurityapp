import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SCREENS, ZonesScreen } from "../../../screens";
import {StackScreenOptions} from "../../options/StackScreenOptions";

export type ZonesNavigatorParamList = {
  [SCREENS.Zones]: undefined
}

const Stack = createNativeStackNavigator<ZonesNavigatorParamList>();

export const ZonesStack = () => {
  return (
    <Stack.Navigator screenOptions={StackScreenOptions} initialRouteName={SCREENS.Zones}>
      <Stack.Screen name={SCREENS.Zones} component={ZonesScreen} />
    </Stack.Navigator>
  );
};
