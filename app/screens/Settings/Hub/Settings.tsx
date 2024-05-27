import {
    $disabled,
    $listItem,
    $screenWithPadding,
} from "../../../shared/styles";
import {ListItem} from "@rneui/base";
import {navigate} from "../../../navigators";
import {IconSvg} from "../../../components";
import {IconName} from "../../../assets";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../../components/DividerGradient";
import React, {useState} from "react";
import {palette} from "../../../theme";
import {LocationSettings} from "./LocationSettings";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {IconSize} from "../../../theme/sizing";
import {USER_MENU_SCREENS} from "../UserMenuScreen";
import {useStore} from "../../../store/app.store";
import {ScrollView} from 'react-native-gesture-handler';
import {SystemInformation} from "./SystemInformation";

export enum HUB_SETTINGS_NAVIGATIONS {
    Users = 'users',
    SystemInformation = 'systemInformation',
    AdvancedSettings = 'advancedSettings',
    Updates = 'updates',
    LocationSettings = 'locationSettings',
    PartitionSettings = 'partitionSettings',
    NetworkSettings = 'networkSettings',
    Cameras = 'cameras',
    HubPassword = 'hubPassword',
    CentralStations = 'centralStations',
    Contacts = 'contacts',
    AutoArm = 'autoArm',
    ShabbatMode = 'shabbatMode',
}


export enum HUB_LOCATION_SETTINGS_NAVIGATIONS {
    HubUpdateSystemLocation = 'hubUpdateSystemLocation',
}

export enum HUB_NETWORK_SETTINGS_NAVIGATIONS {
    HubWifi = 'hubWifi',
    HubLan = 'hubLan',
    HubGSM = 'hubGSM',
}

export const Settings = () => {

    const {selectedHubId} = useStore();
    const [expanded, setExpanded] = useState(false);

    const iconColor = expanded ? palette.green : palette.gray1;

    return (<ScrollView style={$screenWithPadding}>

            <SystemInformation/>


            {selectedHubId && <ListItem
                containerStyle={$listItem}
                onPress={() => navigate(USER_MENU_SCREENS.Users)}>
                <IconSvg name={IconName.Users} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={USER_MENU_SCREENS.Users}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>}
            {selectedHubId && <DividerGradient/>}

            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.AdvancedSettings)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Report}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={HUB_SETTINGS_NAVIGATIONS.AdvancedSettings}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>

            <DividerGradient/>

            {/*<ListItem*/}
            {/*    disabled={true}*/}
            {/*    style={$disabled}*/}
            {/*    onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.Updates)}*/}
            {/*    containerStyle={$listItem}>*/}
            {/*    <IconSvg name={IconName.Updates} width={30} height={30}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.Updates}/></ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}

            <LocationSettings/>
            <DividerGradient/>

            {/*<ListItem*/}
            {/*    disabled={true}*/}
            {/*    style={$disabled}*/}
            {/*    onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.PartitionSettings)}*/}
            {/*    containerStyle={$listItem}>*/}
            {/*    <IconSvg name={IconName.Partition} width={30} height={30}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title><ListItemTitle*/}
            {/*            title={HUB_SETTINGS_NAVIGATIONS.PartitionSettings}/></ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}

            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.NetworkSettings)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Network} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={HUB_SETTINGS_NAVIGATIONS.NetworkSettings}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            {/*<ListItem*/}
            {/*    disabled={true}*/}
            {/*    style={$disabled}*/}
            {/*    onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.Cameras)}*/}
            {/*    containerStyle={$listItem}>*/}
            {/*    <IconSvg name={IconName.Cameras} width={30} height={30}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.Cameras}/></ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}

            {/*<ListItem*/}
            {/*    disabled={true}*/}
            {/*    style={$disabled}*/}
            {/*    onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.HubPassword)}*/}
            {/*    containerStyle={$listItem}>*/}
            {/*    <IconSvg name={IconName.HubPassword} width={30} height={30}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.HubPassword}/></ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}


            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.CentralStations)}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'compass'} color={palette.orange} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={HUB_SETTINGS_NAVIGATIONS.CentralStations}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>

            <DividerGradient/>

            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.Contacts)}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'call-out'} color={palette.orange} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.Contacts}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>


            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.AutoArm)}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'shield'} color={palette.orange} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.AutoArm}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>

            <DividerGradient/>
            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.ShabbatMode)}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'calendar'} color={'yellow'} size={IconSize.ListItem}/>
                {/*<IconSvg name={IconName.ShabbatStatus}/>*/}
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.ShabbatMode}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

        </ScrollView>
    )
}
