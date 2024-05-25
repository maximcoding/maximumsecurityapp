import {ChevronIcon, ChevronIconDir} from "../../../components/Header/ChevronIcon";
import {IconSize} from "../../../theme/sizing";
import {$accordionListItemIcon, $listItem} from "../../../shared/styles";
import {IconSvg} from "../../../components";
import {IconName} from "../../../assets";
import {ListItem} from "@rneui/base";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../../components/DividerGradient";
import {palette, spacing} from "../../../theme";
import {ListItemInput} from "../../../components/ListItem/ListItemInput";
import React, {useEffect, useState} from "react";
import {NETWORK_SETTINGS_NAVIGATIONS} from "./NetworkSettings";
import {SwitchRow} from "../../Hubs/ZoneFeatures/components/shared/SwitchRow";
import {readFirebase, updateFirebase} from "../../../services/api.service";
import {useStore} from "../../../store/app.store";
import {BooleanType, NetworkWifi} from "../../../types/device";

export const WifiSettings = () => {

    const fetch = async (hubId: string) => readFirebase(`devices/${hubId}/desired/configs/networks/wifi`);

    const update = (hubId: string, obj: NetworkWifi) => updateFirebase(`devices/${hubId}/desired/configs/networks/wifi`, obj);


    const {selectedHubId, setIsLoading} = useStore();

    const [expanded, setExpanded] = useState(false);
    const iconColor = expanded ? palette.green : palette.gray1;

    const [wifiSettings, setWifiSettings] = useState<NetworkWifi>(null);

    const handleEnabled = async (val: number) => {
        const obj = {...wifiSettings, enabled: val ? 1 : 0 as BooleanType};
        setWifiSettings(obj);
        await update(selectedHubId, obj);
    }

    const handlePrio = async (val: number) => {
        const obj = {...wifiSettings, prio: +val};
        setWifiSettings(obj);
        await update(selectedHubId, obj);
    }

    const handlePsw = async (psw: string) => {
        const obj = {...wifiSettings, psw};
        setWifiSettings(obj);
        await update(selectedHubId, obj);
    }

    const handleSsid = async (ssid: string) => {
        const obj = {...wifiSettings, ssid};
        setWifiSettings(obj);
        await update(selectedHubId, obj)
    }

    const handleStaticIp = async (staticIP: string) => {
        const obj = {...wifiSettings, staticIP};
        setWifiSettings(obj);
        await update(selectedHubId, obj);
    }

    useEffect(() => {
        setIsLoading(true);
        fetch(selectedHubId).then((res: NetworkWifi) => {
            setWifiSettings(res);
            setIsLoading(false);
        });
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
                           value={wifiSettings?.prio ? wifiSettings?.prio + '' : ''} onChange={handlePrio} title={'prio'}/>
        </ListItem>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput
                placeholder={'****'}
                isPassword={true}
                keyboardType={'numeric'} value={wifiSettings?.psw} onChange={handlePsw} title={'passwordLow'}/>
        </ListItem>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput
                placeholder={'ssid'}
                keyboardType={'numeric'} value={wifiSettings?.ssid} onChange={handleSsid} title={'ssid'}/>
        </ListItem>

        {/*<ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>*/}
        {/*    <ListItemInput*/}
        {/*        keyboardType={'numeric'}*/}
        {/*        placeholder={'staticIP'}*/}
        {/*        value={wifiSettings?.staticIP} onChange={handleStaticIp} title={'staticIP'}/>*/}
        {/*</ListItem>*/}

    </ListItem.Accordion>
}