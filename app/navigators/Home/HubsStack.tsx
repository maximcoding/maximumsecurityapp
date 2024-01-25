import {NAVIGATIONS, SCREENS} from "../../screens"
import {createStackNavigator} from '@react-navigation/stack';
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {
  StackModalScreenOptions, StackScreenOptions,
  StackScreenWithBackButtonHeaderTitleOptions, StackScreenWithBackButtonOptions,
  StackScreenWithHeaderOptions
} from "../options/StackScreenOptions";
import {SelectedHub} from "../../screens/Hubs/SelectedHub/SelectedHub";
import {HubModalList} from "../../screens/Hubs/HubModalList";
import {AvatarUserName} from "../../components/Avatar/AvatarUserName";
import {TouchableOpacity} from "react-native";
import {spacing} from "../../theme";
import {useStore} from "../../store/app.store";
import React, {useEffect} from "react";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {navigate} from "../navigationUtilities";
import {PartitionModal} from "../../screens/Hubs/PartitionModal";
import {UserMenuStack} from "./UserMenuStack";
import {UserSettings} from "../../screens/Settings/UserSettings";
import {AddHubStack} from "./AddHubStack";
import {useErrorMessage} from "../../hooks/useErrorMessage";

const Stack = createStackNavigator();

export type HubStackScreenList = {
  [SCREENS.SelectedHub]: undefined
  [SCREENS.AddHubScanQR]: undefined
  [SCREENS.AddHubSuccess]: undefined
  [SCREENS.HubsModal]: undefined
  [SCREENS.PinCode]: undefined
  [SCREENS.AllDevices]: undefined
  [SCREENS.Partitions]: undefined
}

export const SandwichButton = () => <TouchableOpacity
  style={[{justifyContent: 'center', padding: spacing.lg, paddingTop: 30}]}
  onPress={() => navigate(NAVIGATIONS.UserMenuStack)}
>
  <IconSvg name={IconName.Sandwich}/>
</TouchableOpacity>


export type HubStackScreenProps<T extends keyof HubStackScreenList> = NativeStackScreenProps<HubStackScreenList, T>

export const HubsStack = () => {

  const errorMessage = useErrorMessage();

  const {loadHubs, uid} = useStore();

  useEffect(() => {
    loadHubs(uid);
  }, [uid]);


  return (
    <Stack.Navigator initialRouteName={SCREENS.SelectedHub} screenOptions={HubsScreenOptions}>
      <Stack.Screen name={SCREENS.SelectedHub} component={SelectedHub}/>
      <Stack.Group screenOptions={StackModalScreenOptions}>
        <Stack.Screen name={SCREENS.HubsModal} component={HubModalList}/>
        <Stack.Screen name={SCREENS.PartitionModal} component={PartitionModal}/>
        {/*<Stack.Screen options={(props) => ({...StackScreenWithBackOptions(props), headerBackImage, headerTitle: t(props.route?.name)})} name={SCREENS.SelectRole} component={SelectRoleScreen as any}/>*/}
      </Stack.Group>

    </Stack.Navigator>
  )
}

export const HubsScreenOptions = (props: any) => {
  return {
    ...StackScreenWithHeaderOptions(props),
    headerLeft: () => <AvatarUserName/>,
    headerRight: () => <SandwichButton/>,
  }
}


