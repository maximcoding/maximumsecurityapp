import {NAVIGATIONS, SCREENS} from "../../screens"
import {createStackNavigator} from '@react-navigation/stack';
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {ModalScreenOptions, StackScreenWithHeaderOptions} from "../options/StackScreenOptions";
import {useTranslation} from "react-i18next";
import {navigate} from "../navigationUtilities";
import {BackButton} from "../../components/Buttons/BackButton";
import {SelectedHub} from "../../screens/Hubs/SelectedHub/SelectedHub";
import {AllHubsModal} from "../../screens/Hubs/SelectedDevice/AllHubsModal";
import {AvatarName} from "../../components/Avatar/AvatarName";
import {SandwichButton} from "../../components/Buttons/SandwichButton";
import {View} from "react-native";
import {spacing} from "../../theme";
import {useStore} from "../../store";
import {useFocusEffect} from "@react-navigation/native";
import {useCallback} from "react";

export type HubNavigatorParamList = {
  [SCREENS.SelectedHub]: undefined
  [SCREENS.ScanHubQR]: undefined
  [SCREENS.AddHubSuccess]: undefined
  [SCREENS.AllHubsModal]: undefined
}

const Stack = createStackNavigator();

export type HubNavigatorProps<T extends keyof HubNavigatorParamList> = NativeStackScreenProps<HubNavigatorParamList, T>


export const HubsScreenOptions = (props: any) => {
  return {
    headerTitleContainerStyle: {paddingVertical: 10},
    ...StackScreenWithHeaderOptions(props),
    headerLeft: () => <View style={{padding: spacing.lg}}><AvatarName/></View>,
    headerRight: () => <View style={{padding: spacing.lg}}><SandwichButton/></View>,
  }
}

export const HubStack = ({navigation}: any) => {

  const {t} = useTranslation();
  const {getHubs} = useStore();

  const handleBackButtonPress = () => {
    navigation?.popToTop();
    // @ts-ignore
    navigation?.goBack(null);
    navigate(NAVIGATIONS.HubsStack);
  };


  useFocusEffect(
    useCallback(() => getHubs(), [])
  );


  const headerBackImage = (props: any) => (
    <BackButton {...props} onPress={handleBackButtonPress} title={NAVIGATIONS.HubsStack}/>);

  return (
    <Stack.Navigator
      screenOptions={HubsScreenOptions}
      initialRouteName={SCREENS.SelectedHub}>
      <Stack.Screen name={SCREENS.SelectedHub} component={SelectedHub as any}/>
      <Stack.Group screenOptions={ModalScreenOptions}>
        <Stack.Screen name={SCREENS.AllHubsModal} component={AllHubsModal as any}/>
        {/*<Stack.Screen options={(props) => ({...StackScreenWithBackOptions(props), headerBackImage, headerTitle: t(props.route?.name)})} name={SCREENS.SelectRole} component={SelectRoleScreen as any}/>*/}
      </Stack.Group>
    </Stack.Navigator>
  )
}


