import {NAVIGATIONS, SCREENS} from "../../screens"
import {createStackNavigator} from '@react-navigation/stack';
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {ModalScreenOptions, StackScreenOptions, StackScreenWithHeaderOptions} from "../options/StackScreenOptions";
import {useTranslation} from "react-i18next";
import {navigate} from "../navigationUtilities";
import {BackButton} from "../../components/Header/BackButton";
import {DevicesScreen} from "../../screens/Devices/DevicesScreen";
import {SelectedDevice} from "../../screens/Devices/SelectedDevice/SelectedDevice";
import {AvatarName} from "../../components/Avatar/AvatarName";
import {SandwichButton} from "../../components/SandwichButton";
import {View} from "react-native";
import {spacing} from "../../theme";
import {$screenPadding} from "../../shared/styles";

export type DevicesNavigatorParamList = {
  [SCREENS.Devices]: undefined
  [SCREENS.ScanDevice]: undefined
  [SCREENS.DeviceSuccess]: undefined
  [SCREENS.SelectedDevice]: undefined
}

const Stack = createStackNavigator();

export type DevicesNavigatorProps<T extends keyof DevicesNavigatorParamList> = NativeStackScreenProps<DevicesNavigatorParamList, T>


export const DevicesScreenOptions = (props: any) => {
  return {
    headerTitleContainerStyle: {paddingVertical: 10},
    ...StackScreenWithHeaderOptions(props),
    headerLeft: () => <View style={{padding: spacing.lg}}><AvatarName/></View>,
    headerRight: () => <View style={{padding: spacing.lg}}><SandwichButton/></View>,
  }
}

export const DevicesStack = ({navigation}: any) => {

  const {t} = useTranslation();

  const handleBackButtonPress = () => {
    navigation?.popToTop();
    // @ts-ignore
    navigation?.goBack(null);
    navigate(NAVIGATIONS.DevicesStack);
  };

  const headerBackImage = (props: any) => (
    <BackButton {...props} onPress={handleBackButtonPress} title={NAVIGATIONS.DevicesStack}/>);

  return (
    <Stack.Navigator
      screenOptions={DevicesScreenOptions}
      initialRouteName={SCREENS.Devices}>
      <Stack.Screen name={SCREENS.Devices} component={DevicesScreen as any}/>
      <Stack.Group screenOptions={ModalScreenOptions}>
        <Stack.Screen name={SCREENS.SelectedDevice} component={SelectedDevice as any}/>
        {/*<Stack.Screen options={(props) => ({...StackScreenWithBackOptions(props), headerBackImage, headerTitle: t(props.route?.name)})} name={SCREENS.SelectRole} component={SelectRoleScreen as any}/>*/}
      </Stack.Group>
    </Stack.Navigator>
  )
}


