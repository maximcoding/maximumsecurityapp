import React from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {SCREENS, UserMenuScreen} from "../../screens"
import {
  StackScreenWithBackButtonOptions,
} from "../options/StackScreenOptions";
import {HubStackScreenList} from "./HubsStack";

export type MenuNavigatorParamList = {
  [SCREENS.UserMenu]: undefined
}

const Stack = createNativeStackNavigator<MenuNavigatorParamList>()

export type UserMenuNavigatorProps<T extends keyof HubStackScreenList> = NativeStackScreenProps<HubStackScreenList, T>

export const UserMenuStack = (props) => {


  // navigate(NAVIGATIONS.HubsStack);

  return (
    <Stack.Navigator screenOptions={StackScreenWithBackButtonOptions} initialRouteName={SCREENS.UserMenu}>
      <Stack.Screen name={SCREENS.UserMenu} component={UserMenuScreen}/>
    </Stack.Navigator>
  )
}




