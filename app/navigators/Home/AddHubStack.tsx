import {SCREENS} from "../../screens";
import React from "react";
import {createStackNavigator} from "@react-navigation/stack";
import {AddHubSuccess} from "../../screens/Hubs/AddHub/AddHubSuccess";
import {AddHub} from "../../screens/Hubs/AddHub/AddHub";
import {
  StackModalScreenOptions,
  StackScreenOptions,
  StackScreenWithBackButtonOptions,
  StackTransparentScreenWithHeaderOptions,
} from "../options/StackScreenOptions";
import {UseCameraScreen} from "../../screens/Hubs/AddHub/UseCameraScreen";
import {ScanHubQR} from "../../screens/Hubs/AddHub/ScanHubQR";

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

    <Stack.Group screenOptions={StackScreenOptions}>
      <Stack.Screen name={SCREENS.AddHubPagesView} component={AddHub}/>
      <Stack.Screen name={SCREENS.AddHubScanQR} component={ScanHubQR}/>
      <Stack.Screen name={SCREENS.AddHubSuccess} component={AddHubSuccess} options={StackScreenOptions}/>
    </Stack.Group>

  </Stack.Navigator>
}

