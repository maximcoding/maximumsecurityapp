import {NAVIGATIONS, SCREENS} from "../../screens"
import {createStackNavigator} from '@react-navigation/stack';
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {StackModalScreenOptions, StackScreenWithHeaderOptions} from "../options/StackScreenOptions";
import {SelectedHub} from "../../screens/Hubs/SelectedHub/SelectedHub";
import {HubModalList} from "../../screens/Hubs/HubModalList";
import {AvatarUserName} from "../../components/Avatar/AvatarUserName";
import {TouchableOpacity, View} from "react-native";
import {palette, spacing} from "../../theme";
import {useStore} from "../../store";
import React, {useCallback, useEffect} from "react";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {navigate} from "../navigationUtilities";
import {AllDevices} from "../../screens/Hubs/SelectedHub/HubTabs/AllDevices/AllDevices";
import {Partitions} from "../../screens/Hubs/SelectedHub/HubTabs/Partitions";

const Stack = createStackNavigator();

export type HubStackScreenList = {
  [SCREENS.SelectedHub]: undefined
  [SCREENS.AddHubScanQR]: undefined
  [SCREENS.AddHubSuccess]: undefined
  [SCREENS.HubModalList]: undefined
  [SCREENS.PinCode]: undefined
  [NAVIGATIONS.SettingsStack]: undefined
  [SCREENS.AllDevices]: undefined
  [SCREENS.Partitions]: undefined
}

export const SandwichButton = () => <TouchableOpacity
  onPress={() => navigate(NAVIGATIONS.UserMenuStack)}
  style={{justifyContent: 'center'}}>
  <IconSvg name={IconName.Sandwich}/>
</TouchableOpacity>


export type HubStackScreenProps<T extends keyof HubStackScreenList> = NativeStackScreenProps<HubStackScreenList, T>

export const HubsStack = () => {

  const {loadHubs, uid} = useStore();

  useEffect(() => {
    if (uid) {
      loadHubs(uid);
    }
  }, [uid])

  return (
    <Stack.Navigator initialRouteName={SCREENS.SelectedHub} screenOptions={HubsScreenOptions}>
      <Stack.Screen name={SCREENS.SelectedHub} component={SelectedHub}/>
      <Stack.Screen name={SCREENS.AllDevices} component={AllDevices}/>
      <Stack.Screen name={SCREENS.Partitions} component={Partitions}/>
      <Stack.Group screenOptions={StackModalScreenOptions}>
        <Stack.Screen name={SCREENS.HubModalList} component={HubModalList}/>
        {/*<Stack.Screen options={(props) => ({...StackScreenWithBackOptions(props), headerBackImage, headerTitle: t(props.route?.name)})} name={SCREENS.SelectRole} component={SelectRoleScreen as any}/>*/}
      </Stack.Group>
    </Stack.Navigator>
  )
}

export const HubsScreenOptions = (props: any) => {
  return {
    ...StackScreenWithHeaderOptions(props),
    headerTitleContainerStyle: {
      paddingVertical: 10,
    },
    headerLeft: () => <View style={{padding: spacing.lg}}><AvatarUserName/></View>,
    headerRight: () => <View style={{padding: spacing.lg}}><SandwichButton/></View>,
  }
}


