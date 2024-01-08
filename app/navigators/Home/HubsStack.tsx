import {NAVIGATIONS, SCREENS} from "../../screens"
import {createStackNavigator} from '@react-navigation/stack';
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {
  StackModalScreenOptions,
  StackScreenWithBackButtonHeaderTitleOptions, StackScreenWithBackButtonOptions,
  StackScreenWithHeaderOptions
} from "../options/StackScreenOptions";
import {SelectedHub} from "../../screens/Hubs/SelectedHub/SelectedHub";
import {HubModalList} from "../../screens/Hubs/HubModalList";
import {AvatarUserName} from "../../components/Avatar/AvatarUserName";
import {TouchableOpacity} from "react-native";
import {spacing} from "../../theme";
import {useStore} from "../../store";
import React, {useEffect} from "react";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {navigate} from "../navigationUtilities";
import {PartitionModal} from "../../screens/Hubs/PartitionModal";
import {ZoneFeatures} from "../../screens/Hubs/ZoneFeatures/ZoneFeatures";
import {$screenPadding} from "../../shared/styles";

const Stack = createStackNavigator();

export type HubStackScreenList = {
  [SCREENS.SelectedHub]: undefined
  [SCREENS.AddHubScanQR]: undefined
  [SCREENS.AddHubSuccess]: undefined
  [SCREENS.HubsModal]: undefined
  [SCREENS.PinCode]: undefined
  [NAVIGATIONS.SettingsStack]: undefined
  [SCREENS.AllDevices]: undefined
  [SCREENS.Partitions]: undefined
}

export const SandwichButton = () => <TouchableOpacity
  onPress={() => navigate(NAVIGATIONS.UserMenuStack)}
  style={[{justifyContent: 'center', padding: spacing.lg}]}>
  <IconSvg name={IconName.Sandwich}/>
</TouchableOpacity>


export type HubStackScreenProps<T extends keyof HubStackScreenList> = NativeStackScreenProps<HubStackScreenList, T>

export const HubsStack = () => {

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
    headerTitleContainerStyle: {
      paddingVertical: 10,
    },
    headerLeft: () => <AvatarUserName/>,
    headerRight: () => <SandwichButton/>,
  }
}


