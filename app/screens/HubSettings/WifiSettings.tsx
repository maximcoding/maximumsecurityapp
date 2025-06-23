import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {$accordionListItemIcon, $listItem} from "../../shared/styles.ts";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItem} from "@rneui/base";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {palette, spacing} from "../../theme";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import React, {useEffect, useLayoutEffect, useState} from "react";
import {NETWORK_SETTINGS_NAVIGATIONS} from "./NetworkSettings.tsx";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";
import {readFirebase, updateFirebase} from "../../services/api.service.ts";
import {useStore} from "../../store/app.store.ts";
import {BooleanType, NetworkWifi} from "../../types/device.ts";
import {TouchableOpacity} from "react-native";

export const WifiSettings = ({navigation}) => {


    const [isDirty, setIsDirty] = useState(false);
    const {selectedHubId, setIsLoading} = useStore();

    const [expanded, setExpanded] = useState(false);
    const iconColor = expanded ? palette.green : palette.gray1;

    const [wifiSettings, setWifiSettings] = useState<NetworkWifi>(null);

    useLayoutEffect(() => {
        if (isDirty) {
            navigation.setOptions({
                headerRight: () => (
                    <TouchableOpacity
                        style={{padding: spacing.sm}}
                        onPress={() => {
                            updateFirebase(`devices/${selectedHubId}/desired/configs/networks/wifi`, wifiSettings);
                            setIsDirty(false);
                        }}>
                        <IconSvg name={IconName.Selected} color={palette.green} fillColor={palette.green}/>
                    </TouchableOpacity>
                ),
            })
        } else {
            navigation.setOptions({
                headerRight: () => <></>,
            })
        }
    }, [navigation, isDirty, selectedHubId, wifiSettings]);
    const fetch = async (hubId: string) => readFirebase(`devices/${hubId}/desired/configs/networks/wifi`);

    const update = (hubId: string, obj: NetworkWifi) => {
        setIsDirty(true);
        setWifiSettings(obj);
    }


    const handleEnabled = async (val: number) => {
        const obj = {...wifiSettings, enabled: val ? 1 : 0 as BooleanType};
        await update(selectedHubId, obj);
    }

    const handlePrio = async (val: number) => {
        const obj = {...wifiSettings, prio: +val};
        await update(selectedHubId, obj);
    }

    const handlePsw = async (psw: string) => {
        const obj = {...wifiSettings, psw};
        await update(selectedHubId, obj);
    }

    const handleSsid = async (ssid: string) => {
        const obj = {...wifiSettings, ssid};
        await update(selectedHubId, obj)
    }

    const handleStaticIp = async (staticIP: string) => {
        const obj = {...wifiSettings, staticIP};
        await update(selectedHubId, obj);
    }

    useEffect(() => {
        setIsLoading(true);
        fetch(selectedHubId).then((res: NetworkWifi) => {
            setWifiSettings(res);
            setIsLoading(false);
        }).catch(err => console.log('NetworkWifi', err));
    }, [selectedHubId]);

    return <ListItem.Accordion
        icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
        containerStyle={$listItem}
        content={
            <><IconSvg
                color={iconColor} style={[$accordionListItemIcon]} name={IconName.Wifi}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={NETWORK_SETTINGS_NAVIGATIONS.Wifi}/></ListItem.Title>
                </ListItem.Content>
            </>
        }
        isExpanded={expanded}
        onPress={() => setExpanded(!expanded)}>
        <DividerGradient/>
        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <SwitchRow labelText={'enabled'}
                       showExclamation={false}
                       isEnabled={wifiSettings?.enabled === 1}
                       onValueChange={value => handleEnabled(+value)}/>
        </ListItem>


        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput keyboardType={'numeric'}
                           placeholder={'priority'}
                           value={wifiSettings?.prio ? wifiSettings?.prio + '' : ''}
                           onChange={handlePrio}
                           title={'prio'}/>
        </ListItem>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput
                placeholder={'****'}
                isPassword={true}
                value={wifiSettings?.psw}
                onChange={handlePsw}
                title={'passwordLow'}/>
        </ListItem>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput
                placeholder={'ssid'}
                value={wifiSettings?.ssid}
                onChange={handleSsid} title={'ssid'}/>
        </ListItem>

        {/*<ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>*/}
        {/*    <ListItemInput*/}
        {/*        keyboardType={'numeric'}*/}
        {/*        placeholder={'staticIP'}*/}
        {/*        value={wifiSettings?.staticIP} onChange={handleStaticIp} title={'staticIP'}/>*/}
        {/*</ListItem>*/}

    </ListItem.Accordion>
}
