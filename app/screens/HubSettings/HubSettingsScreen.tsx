import {ListItem} from "@rneui/base";
import React, {useEffect, useState} from "react";
import {LocationSettings} from "./LocationSettings.tsx";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {ScrollView} from 'react-native-gesture-handler';
import {SystemInformation} from "./SystemInformation.tsx";
import {useStore} from "../../store/app.store.ts";
import {fontSize, palette, spacing} from "../../theme";
import {$listItem, $row, $screenWithPadding, $textSmallGray, $textSmallWhite, $textTiny} from "../../shared/styles.ts";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {navigate} from "../../navigators";
import {IconName} from "../../assets";
import {IconSvg} from "../../components";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {ListItemSubtitle} from "../../components/ListItem/ListItemSubTitle.tsx";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {SystemParams} from "../../types/systemParams.ts";
import {Alert, Text, View} from "react-native";
import {ShabbatMode, ShabbatModeText} from "./ShabbatMode.tsx";
import {useApiService} from "../../services/api.service.ts";
import {useTranslation} from "react-i18next";
import {ListItemValue} from "../../components/ListItem/ListItemValue.tsx";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {isRTL} from "../../i18n";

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

export const CONFIG_CACHE_KEY = "config_autoArm";


export const HubSettingsScreen = () => {

    const {selectedHubId, uid} = useStore();
    const {t} = useTranslation();
    const [expanded, setExpanded] = useState(false);
    const [shabbatMode, setShabbatMode] = useState<string>();
    const {getSysParams} = useApiService();

    const iconColor = expanded ? palette.green : palette.gray1;

    const fetchShabbatConfig = async () => {
        const cacheKey = `${CONFIG_CACHE_KEY}_${selectedHubId}`;
        try {
            const cachedData = await AsyncStorage.getItem(cacheKey);
            if (cachedData) {
                const sysParams: SystemParams = JSON.parse(cachedData);
                setShabbatMode(t(ShabbatModeText[sysParams.shabbat.mode]));
            } else {
                const sysParams: SystemParams = await getSysParams(selectedHubId);
                await AsyncStorage.setItem(cacheKey, JSON.stringify(sysParams));
                setShabbatMode(t(ShabbatModeText[sysParams.shabbat.mode]));
            }
        } catch (error) {
            Alert.alert("Error fetching config:", error.message);
        }
    }

    useEffect(() => {
        if (selectedHubId) {
            fetchShabbatConfig();
        }
    }, [selectedHubId]);

    return (<ScrollView>

            {selectedHubId && <SystemInformation/>}
            {selectedHubId && <DividerGradient/>}
            {selectedHubId && <ListItem
                containerStyle={$listItem}
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.Users)}>
                <IconSvg name={IconName.Users} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.Users}/></ListItem.Title>
                </ListItem.Content>
                <ChevronIcon size={IconSize.Button}/>
            </ListItem>}
            {selectedHubId && <DividerGradient/>}

            <ListItem onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.AdvancedSettings)}
                      containerStyle={$listItem}>
                <IconSvg name={IconName.AdvancedSettings}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={HUB_SETTINGS_NAVIGATIONS.AdvancedSettings}/></ListItem.Title>
                </ListItem.Content>
                <ChevronIcon size={IconSize.Button}/>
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
                <ChevronIcon size={IconSize.Button}/>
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
                <ChevronIcon size={IconSize.Button}/>
            </ListItem>

            <DividerGradient/>

            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.Contacts)}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'call-out'} color={palette.orange} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.Contacts}/></ListItem.Title>
                </ListItem.Content>
                <ChevronIcon size={IconSize.Button}/>
            </ListItem>
            <DividerGradient/>


            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.AutoArm)}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'shield'} color={palette.orange} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.AutoArm}/></ListItem.Title>
                </ListItem.Content>
                <ChevronIcon size={IconSize.Button}/>
            </ListItem>

            <DividerGradient/>
            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.ShabbatMode, {hubId: selectedHubId})}
                containerStyle={$listItem}>
                <IconSvg style={{right: 4}} name={IconName.Shabbat} size={IconSize.Button}/>
                <ListItem.Content>
                    <ListItem.Title>
                        <ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.ShabbatMode}/>
                    </ListItem.Title>
                </ListItem.Content>
                <ListItem.Title><ListItemValue style={{color: palette.gray3}} value={shabbatMode}/></ListItem.Title>
                <ChevronIcon size={IconSize.Button}/>
            </ListItem>
            <DividerGradient/>

        </ScrollView>
    )
}
