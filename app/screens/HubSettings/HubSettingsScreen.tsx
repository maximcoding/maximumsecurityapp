import {ListItem} from "@rneui/base";
import React, {useState} from "react";
import {LocationSettings} from "./LocationSettings.tsx";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {ScrollView} from 'react-native-gesture-handler';
import {SystemInformation} from "./SystemInformation.tsx";
import {AccessSettingsScreen} from "../UserDetails/AccessSettingsScreen/AccessSettingsScreen.tsx";
import {useStore} from "../../store/app.store.ts";
import {palette, spacing} from "../../theme";
import {$listItem, $listItemTitle, $screenWithPadding} from "../../shared/styles.ts";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {navigate} from "../../navigators";
import {IconName} from "../../assets";
import {IconSvg} from "../../components";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import {useHubName} from "../../hooks/useHubName.tsx";

export enum HUB_SETTINGS_NAVIGATIONS {
    Users = 'users',
    SelectRole = 'selectRole',
    PinCode = 'pinCodeScreen',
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

export const HubSettingsScreen = () => {

    const {selectedHubId, uid} = useStore();
    const [expanded, setExpanded] = useState(false);
    const iconColor = expanded ? palette.green : palette.gray1;

    return (<ScrollView style={$screenWithPadding}>


            {selectedHubId && <SystemInformation/>}
            {selectedHubId && <DividerGradient/>}

            {selectedHubId && <AccessSettingsScreen hubId={selectedHubId} code={'1233'}/>}
            {selectedHubId && <DividerGradient/>}

            {selectedHubId && <ListItem
                containerStyle={$listItem}
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.Users)}>
                <IconSvg name={IconName.Users} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.Users}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>}
            {selectedHubId && <DividerGradient/>}

            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.AdvancedSettings)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.AdvancedSettings}/>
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
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.ShabbatMode, {hubId: selectedHubId})}
                containerStyle={$listItem}>
                <IconSvg style={{right: 4}} name={IconName.Shabbat} size={IconSize.Button}/>
                <ListItem.Content style={{right: 6}}>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.ShabbatMode}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

        </ScrollView>
    )
}
