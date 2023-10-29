import {SCREENS} from "../../screens";
import React from "react";
import {createStackNavigator} from "@react-navigation/stack";
import {StackScreenWithBackOptions} from "../options/StackScreenOptions";
import {DeviceSuccess} from "../../screens/Devices/AddDevice/DeviceSuccess";
import {useTranslation} from "react-i18next";
import {AddDevice} from "../../screens/Devices/AddDevice/AddDevice";

export type AddDeviceStackParamList = {
  [SCREENS.AddDevice]: undefined
  [SCREENS.ScanDevice]: undefined
  [SCREENS.DeviceSuccess]: undefined
}
const Stack = createStackNavigator<AddDeviceStackParamList>();

const AddDeviceStackScreenOptions = (props) => ({
    ...StackScreenWithBackOptions(props),
    headerShown: false,
  }
)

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

  // const headerBackImage = (props: any) => (<HeaderBackButton {...props} onPress={handleBackButtonPress} title={NAVIGATIONS.DevicesStack}/>);

  return <Stack.Navigator screenOptions={AddDeviceStackScreenOptions} initialRouteName={SCREENS.AddDevice}>
    <Stack.Screen name={SCREENS.AddDevice} component={AddDevice as any}/>
    <Stack.Screen name={SCREENS.DeviceSuccess} component={DeviceSuccess as any}/>
  </Stack.Navigator>
}
