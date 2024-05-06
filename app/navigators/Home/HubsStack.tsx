import {NAVIGATIONS, SCREENS} from "../../screens"
import {createStackNavigator} from '@react-navigation/stack';
import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {StackModalScreenOptions, StackScreenOptions} from "../options/StackScreenOptions";
import {SelectedHub} from "../../screens/Hubs/SelectedHub/SelectedHub";
import {HubModalList} from "../../screens/Hubs/HubModalList";
import {TouchableOpacity, ViewStyle} from "react-native";
import {spacing} from "../../theme";
import {useStore} from "../../store/app.store";
import React, {useEffect} from "react";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {navigate} from "../navigationUtilities";
import {PartitionLinkModal} from "../../screens/Hubs/PartitionLinkModal";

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

export const SandwichButton = () => {

    const {selectedHubId} = useStore();

    return <TouchableOpacity
        // disabled={!selectedHubId}
        style={[sandwichStyle$]}
        onPress={() => navigate(NAVIGATIONS.UserMenuStack)}>
        <IconSvg name={IconName.Sandwich}/>
    </TouchableOpacity>
}

const sandwichStyle$: ViewStyle = {
    justifyContent: 'center',
    padding: spacing.lg,
    paddingTop: 30
};


export type HubStackScreenProps<T extends keyof HubStackScreenList> = NativeStackScreenProps<HubStackScreenList, T>

export const HubsStack = () => {

    const {loadHubs, uid} = useStore();

    useEffect(() => {
        loadHubs(uid);
    }, [uid]);


    return (
        <Stack.Navigator initialRouteName={SCREENS.SelectedHub} screenOptions={StackScreenOptions}>
            <Stack.Screen name={SCREENS.SelectedHub} component={SelectedHub}/>
            <Stack.Group screenOptions={StackModalScreenOptions}>
                <Stack.Screen name={SCREENS.HubsModal} component={HubModalList}/>
                <Stack.Screen name={SCREENS.PartitionModal} component={PartitionLinkModal}/>
                {/*<Stack.Screen options={(props) => ({...StackScreenWithBackOptions(props), headerBackImage, headerTitle: t(props.route?.name)})} name={SCREENS.SelectRole} component={SelectRoleScreen as any}/>*/}
            </Stack.Group>

        </Stack.Navigator>
    )
}


