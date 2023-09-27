import React from "react"
import {NAVIGATIONS, PinCodeScreen, SCREENS} from "../../screens"
import {createStackNavigator} from '@react-navigation/stack';
import {AddDeviceScreen} from "../../screens/Devices/AddDeviceScreen";
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {DevicesScreen} from "../../screens/Devices/DevicesScreen";
import {SelectRoleScreen} from "../../screens/Devices/ControlMenu/CodeAndPhoneNumbers/SelectRoleScreen";
import {ModalScreenOptions, StackScreenOptions, StackScreenWithBackOptions} from "../options/StackScreenOptions";
import {useTranslation} from "react-i18next";
import {HeaderRightButton} from "../../components/HeaderRightButton";
import {useNavigation} from "@react-navigation/native";
import {navigate} from "../navigationUtilities";
import HeaderBackButton from "../../components/HeaderBackButton";
import {Text} from "react-native";

export type DevicesNavigatorParamList = {
  [SCREENS.Devices]: undefined
  [SCREENS.AddDevice]: undefined
  [SCREENS.PinCode]: undefined
  [SCREENS.SelectRole]: undefined
}

const Stack = createStackNavigator();

export type DevicesNavigatorProps<T extends keyof DevicesNavigatorParamList> = NativeStackScreenProps<DevicesNavigatorParamList, T>

export const DevicesStack = ({navigation}: any) => {
  const {t} = useTranslation();

  const handleBackButtonPress = () => {
    navigation.popToTop();
    // navigation.goBack(null);
    navigate(NAVIGATIONS.DevicesStack);
  };

  const headerBackImage = (props: any) => (
    <HeaderBackButton {...props} onPress={handleBackButtonPress} title={NAVIGATIONS.DevicesStack}/>);


  return (
    <Stack.Navigator
      screenOptions={StackScreenOptions}
      initialRouteName={SCREENS.Devices}>
      <Stack.Screen name={SCREENS.Devices} component={DevicesScreen as any}/>
      <Stack.Group screenOptions={ModalScreenOptions}>
        <Stack.Screen
          options={(props) => ({
            ...StackScreenWithBackOptions(props),
            headerBackImage,
            headerTitle: t(props.route?.name)
          })}
          name={SCREENS.PinCode} component={PinCodeScreen as any}/>

        <Stack.Screen options={(props) => ({
          ...StackScreenWithBackOptions(props), headerBackImage,
          headerTitle: t(props.route?.name)
        })}
                      name={SCREENS.AddDevice} component={AddDeviceScreen as any}/>

        <Stack.Screen options={(props) => ({
          ...StackScreenWithBackOptions(props), headerBackImage,
          headerTitle: t(props.route?.name)
        })}
                      name={SCREENS.SelectRole}
                      component={SelectRoleScreen as any}/>
      </Stack.Group>
    </Stack.Navigator>
  )
}


