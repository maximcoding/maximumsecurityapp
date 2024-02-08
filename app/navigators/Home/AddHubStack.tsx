import {SCREENS} from "../../screens";
import React from "react";
import {createStackNavigator} from "@react-navigation/stack";
import {AddHubPages} from "../../screens/Hubs/AddHub/AddHubPages";
import {
  StackModalScreenOptions,
  StackScreenWithBackButtonOptions,
  StackTransparentScreenWithHeaderOptions,
} from "../options/StackScreenOptions";
import {UseCameraScreen} from "../../screens/Hubs/AddHub/UseCameraScreen";

export type AddHubPagesStackList = {
  [SCREENS.AddHubUseCamera]: undefined
  [SCREENS.AddHubScanQR]: undefined
  [SCREENS.AddHubPagesView]: undefined
  [SCREENS.AddHubSuccess]: undefined
}
const Stack = createStackNavigator<AddHubPagesStackList>();


export const AddHubStack = (props) => {

  return <Stack.Navigator initialRouteName={SCREENS.AddHubPagesView}>

    <Stack.Group screenOptions={StackModalScreenOptions}>
      <Stack.Screen options={StackTransparentScreenWithHeaderOptions}
                    name={SCREENS.AddHubUseCamera}
                    component={UseCameraScreen}/>
    </Stack.Group>

    <Stack.Group screenOptions={StackScreenWithBackButtonOptions}>
      <Stack.Screen name={SCREENS.AddHubPagesView} component={AddHubPages}/>
    </Stack.Group>

  </Stack.Navigator>
}

