import {SCREENS} from "../../screens";
import React from "react";
import {createStackNavigator} from "@react-navigation/stack";
import {DeviceSuccess} from "../../screens/Devices/AddDevice/DeviceSuccess";
import {useTranslation} from "react-i18next";
import {AddDevice} from "../../screens/Devices/AddDevice/AddDevice";
import {
  StackScreenWithHeaderOptions
} from "../options/StackScreenOptions";

export type AddDeviceStackParamList = {
  [SCREENS.AddDevice]: undefined
  [SCREENS.ScanDevice]: undefined
  [SCREENS.DeviceSuccess]: undefined
}
const Stack = createStackNavigator<AddDeviceStackParamList>();

export const AddDeviceStack = ({navigation}) => {

  const {t} = useTranslation();

  // React.useEffect(() => {
  //   navigation.setOptions({
  //     title: '',
  //     headerLeft: headerBackImage
  //   });
  // }, [navigation]);

  // const handleBackButtonPress = () => {
  //   navigation?.popToTop();
  //   @ts-ignore
  // navigation?.goBack(null);
  // navigate(NAVIGATIONS.DevicesStack);
  // };

  // const headerBackImage = (props: any) => (<BackButton {...props} onPress={handleBackButtonPress} title={NAVIGATIONS.DevicesStack}/>);

  return <Stack.Navigator screenOptions={StackScreenWithHeaderOptions} initialRouteName={SCREENS.AddDevice}>
    <Stack.Screen name={SCREENS.AddDevice} component={AddDevice as any}/>
    <Stack.Screen name={SCREENS.DeviceSuccess} component={DeviceSuccess as any}/>
  </Stack.Navigator>
}
