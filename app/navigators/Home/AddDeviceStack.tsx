import {SCREENS} from "../../screens";
import React, {useEffect} from "react";
import {createStackNavigator} from "@react-navigation/stack";
import {AddHubSuccess} from "../../screens/Hubs/SelectedHub/AddNewHub/AddHubSuccess";
import {useTranslation} from "react-i18next";
import {AddHubPages} from "../../screens/Hubs/SelectedHub/AddNewHub/AddHubPages";
import {ModalScreenOptions, StackScreenWithHeaderOptions,} from "../options/StackScreenOptions";
import {$headerHeight, $headerTitle} from "../../shared/styles";
import {palette} from "../../theme";
import {BackButton} from "../../components/Buttons/BackButton";
import {UseCameraModal} from "../../screens/Hubs/SelectedHub/AddNewHub/UseCameraModal";
import useKeyboardListener from "../../hooks/useKeyboardListener";

export type AddDeviceStackParamList = {
  [SCREENS.UseCamera]: undefined
  [SCREENS.AddHubPages]: undefined
  [SCREENS.ScanHubQR]: undefined
  [SCREENS.AddHubSuccess]: undefined
}
const Stack = createStackNavigator<AddDeviceStackParamList>();

export const AddDeviceStack = ({navigation}) => {

  const {t} = useTranslation();
  const {isKeyboardOpen} = useKeyboardListener();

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
  // navigate(NAVIGATIONS.HubStack);
  // };
  // const headerBackImage = (props: any) => (<BackButton {...props} onPress={handleBackButtonPress} title={NAVIGATIONS.HubStack}/>);

  return <Stack.Navigator screenOptions={AddDeviceOptions}
                          initialRouteName={SCREENS.AddHubPages}>
    <Stack.Screen
      options={{headerShown: !isKeyboardOpen}}
      name={SCREENS.AddHubPages}
      component={AddHubPages as any}/>
    <Stack.Screen
      name={SCREENS.ScanHubQR}
      component={AddHubSuccess as any}/>
    <Stack.Screen
      name={SCREENS.AddHubSuccess}
      component={AddHubSuccess as any}/>
    <Stack.Group screenOptions={ModalScreenOptions}>
      <Stack.Screen options={(props) => ({
        ...StackScreenWithHeaderOptions(props),
        cardStyle: {
          backgroundColor: palette.transparent,
          opacity: 0.8
        },
      })} name={SCREENS.UseCamera} component={UseCameraModal as any}/>
    </Stack.Group>
  </Stack.Navigator>
}

export const AddDeviceOptions = (props: any) => {
  return {
    ...props,
    headerShown: true, // mandatory
    headerShadowVisible: false, // removed bottom border
    headerBackTitleVisible: false,
    headerTitleAlign: 'center',
    headerTitleStyle: $headerTitle,
    headerTintColor: palette.white,
    headerStyle: {
      height: $headerHeight,
      backgroundColor: palette.black,
      borderBottomWidth: 0
    },
    headerTitle: () => {
    },
    headerBackImage: () => (<BackButton showTitle={true} {...props}/>),
  }
}

