import React, {useMemo} from "react"
import {createNativeStackNavigator, NativeStackScreenProps} from "@react-navigation/native-stack"
import {SCREENS, UserMenuScreen} from "../../screens"
import {
  StackModalScreenOptions,
  StackScreenWithBackButtonOptions, StackScreenWithHeaderOptions,
} from "../options/StackScreenOptions";
import {HubStackScreenList, SandwichButton} from "./HubsStack";
import {AuthStackOptions} from "../AuthStack";
import {AvatarUserName} from "../../components/Avatar/AvatarUserName";
import {BackButton} from "../../components/Buttons/BackButton";
import {navigate} from "../navigationUtilities";
import {$headerHeight, $headerTitle} from "../../shared/styles";
import {palette} from "../../theme";
import {HeaderTitle} from "../../components/Titles/HeaderTitle";
import {useTranslation} from "react-i18next";
import {useStore} from "../../store";
import {useHubName} from "../../hooks/useHubName";
import {View} from "react-native";

export type MenuNavigatorParamList = {
  [SCREENS.UserMenu]: undefined
}

const Stack = createNativeStackNavigator<MenuNavigatorParamList>()

export type UserMenuNavigatorProps<T extends keyof HubStackScreenList> = NativeStackScreenProps<HubStackScreenList, T>

export const UserMenuStack = (props) => {


  // navigate(NAVIGATIONS.HubsStack);

  return (<Stack.Navigator initialRouteName={SCREENS.UserMenu} screenOptions={HubsScreenOptions}>
      <Stack.Screen name={SCREENS.UserMenu} component={UserMenuScreen}/>
    </Stack.Navigator>
  )
}


export const HubsScreenOptions = (props: any) => {

  const hubName = useHubName();
  const {t} = useTranslation();

  const headerTitle = useMemo(() => `${hubName} | ${t('menu')}`, [hubName]);

  const handleBackButton = () => {
    navigate(SCREENS.SelectedHub);
  }
  return {
    ...StackScreenWithHeaderOptions(props),
    headerTitleContainerStyle: {
      paddingVertical: 10,
    },
    headerShown: true, // mandatory
    headerShadowVisible: false, // removed bottom border
    headerBackTitleVisible: false,
    headerTitleAlign: 'center',
    headerTitleStyle: $headerTitle,
    headerTintColor: palette.white,
    headerStyle: {
      borderBottomWidth: 0,
      backgroundColor: palette.transparent
    },
    headerTitle: (props) => <View style={{
      height: $headerHeight,
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <HeaderTitle title={headerTitle}/>
    </View>,
    headerLeft: () => <BackButton onPress={handleBackButton}/>,
  }
}

