import React, {useEffect, useState} from "react"
import {NAVIGATIONS, SCREENS} from "../../index";
import {navigate} from "../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {RouteProp} from "@react-navigation/native";
import {ListItem} from "@rneui/base";
import {useTranslation} from "react-i18next";
import {palette} from "../../../theme";
import {ListItemValue} from "../../../components/ListItem/ListItemValue";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {useStore} from "../../../store/app.store";
import {
    $listItem,
} from "../../../shared/styles";
import {
    InnerBottomTabsParamList,
    InnerBottomTabsProps
} from "../../../navigators/Home/InnerBottomTabsExample/InnerBottomTabsExample";

export interface ControlMenuScreenParams {
    hubId: string;
    code: number;
}

export interface ControlMenuScreenRoute extends RouteProp<InnerBottomTabsParamList, any> {
    params?: ControlMenuScreenParams | any
}

export interface ControlMenuScreenProps extends InnerBottomTabsProps<any> {
    navigation: NativeStackNavigationProp<InnerBottomTabsParamList, any, undefined>,
    route: ControlMenuScreenRoute;
}


export const HubDetailsScreen = ({navigation, route}: ControlMenuScreenProps) => {

    const {t} = useTranslation();
    const {hubId, code} = route.params;

    const {uid, getHubDevice, updateHubDevice, error, setError} = useStore(state => state);
    // const {addUserToDevice} = useApiService();
    const [expanded, setExpanded] = useState(false);
    const [openDatePicker, setOpenDatePicker] = useState(false);
    const [expirationTime, setExpirationTime] = useState<number | null>(null);
    const [displayTime, setDisplayTime] = useState('');

    const handleReportsOnPress = () => {
        navigate(NAVIGATIONS.ReportsStack, {hubId})
    }
    const handleNetworkOnPress = () => {
        navigate(SCREENS.NetworkSettings, {hubId})
    }

    // const handleConfirmDate = async (date: Date) => {
    //     const expirationTime = createExpirationTime(date);
    //     setOpenDatePicker(false);
    //     setExpirationTime(expirationTime);
    //     if (userDevice) {
    //         const updatedUserDevice: HubUnit = {...userDevice, expirationTime};
    //         await updateHubDevice(hubId, updatedUserDevice);
    //         // TODO toast
    //     }
    // };
    //
    // const handleCancelDate = () => {
    //     if (userDevice) {
    //         setExpirationTime(null);
    //         setOpenDatePicker(false)
    //     }
    // };


    const handleOnPressUsers = () => {

    }

    const [ownerUid, setOwnerUid] = useState('');

    const handleAddOwner = async () => {
        // await registerOwner(hubId, ownerUid)
    }

    return (
        <>
            {/*<AccessSettingsScreen hubId={hubId} code={code}/>*/}

            <ListItem bottomDivider containerStyle={$listItem} onPress={handleReportsOnPress}>
                <SimpleLineIcon name={'screen-tablet'} color={palette.white} size={16}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'reports'}/></ListItem.Title>
                    <ListItem.Subtitle><ListItemValue value={t('accessSettings')}/></ListItem.Subtitle>
                </ListItem.Content>
                <ListItem.Chevron/>
            </ListItem>
        </>
    )
}


