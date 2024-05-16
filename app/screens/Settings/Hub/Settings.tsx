import {Screen} from "../../../components/Screen/Screen";
import {
    $accordionListItemIcon,
    $columnCenter, $disabled,
    $listItem,
    $screenWithPadding,
    $textSemiBold,
    $textWhite
} from "../../../shared/styles";
import {ListItem} from "@rneui/base";
import {navigate} from "../../../navigators";
import {IconSvg, ScreenX} from "../../../components";
import {IconName} from "../../../assets";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../../components/DividerGradient";
import React, {useState} from "react";
import {palette} from "../../../theme";
import {Text, TouchableOpacity, View} from "react-native";
import {ListItemValue} from "../../../components/ListItem/ListItemValue";
import {LocationSettings} from "./LocationSettings";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {IconSize} from "../../../theme/sizing";

export enum HUB_SETTINGS_NAVIGATIONS {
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

    const [expanded, setExpanded] = useState(false);

    const iconColor = expanded ? palette.green : palette.gray1;

    return (<ScreenX preset={'scroll'} safeAreaEdges={["top", "bottom"]} style={$screenWithPadding}>

            <ListItem.Accordion
                // icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
                containerStyle={$listItem}
                content={
                    <>
                        <IconSvg
                            color={iconColor}
                            style={[$accordionListItemIcon]} name={IconName.Settings}/>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle
                                title={HUB_SETTINGS_NAVIGATIONS.SystemInformation}/></ListItem.Title>
                            {/*<ListItem.Subtitle><ListItemSubtitle title={'versions'}/></ListItem.Subtitle>*/}
                        </ListItem.Content>
                    </>
                }
                isExpanded={expanded}
                onPress={() => setExpanded(!expanded)}>
                <DividerGradient/>
                <ListItem containerStyle={$listItem} topDivider={false}>
                    {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'hardwareVersion'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity onPress={() => {
                    }}>
                        <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem>
                <DividerGradient/>
                <ListItem containerStyle={$listItem} topDivider={false}>
                    {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'cloudRegistrationDate'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity onPress={() => {
                    }}>
                        <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem>
                <DividerGradient/>
                <ListItem containerStyle={$listItem} topDivider={false}>
                    {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'receiverVersion'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity onPress={() => {
                    }}>
                        <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem>
                <DividerGradient/>
                <ListItem containerStyle={$listItem} topDivider={false}>
                    {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'areaTime'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity onPress={() => {
                    }}>
                        <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem>
                <DividerGradient/>
                <ListItem containerStyle={$listItem} topDivider={false}>
                    {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'imei'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity onPress={() => {
                    }}>
                        <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem>
                <DividerGradient/>
                <ListItem containerStyle={$listItem} topDivider={false}>
                    {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'systemSoftwareVersion'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity onPress={() => {
                    }}>
                        <ListItem.Title><ListItemValue value={''}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem>
                <DividerGradient/>
            </ListItem.Accordion>
            <DividerGradient/>

            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.AdvancedSettings)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Report}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.AdvancedSettings}/></ListItem.Title>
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

            <ListItem
                disabled={true}
                style={$disabled}
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.PartitionSettings)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Partition} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.PartitionSettings}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>

            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.NetworkSettings)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Network} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.NetworkSettings}/></ListItem.Title>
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

            <ListItem
                disabled={true}
                style={$disabled}
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.HubPassword)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.HubPassword} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.HubPassword}/></ListItem.Title>
                </ListItem.Content>
            </ListItem>
            <DividerGradient/>


            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.CentralStations)}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'compass'} color={palette.orange} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.CentralStations}/></ListItem.Title>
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

        </ScreenX>
    )
}
