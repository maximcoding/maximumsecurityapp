import {readFirebase, updateFirebase} from "../../services/api.service.ts";
import {BooleanType, NetworkLan, NetworkWifi} from "../../types/device.ts";
import {useStore} from "../../store/app.store.ts";
import React, {useEffect, useState} from "react";
import {palette, spacing} from "../../theme";
import {ListItem} from "@rneui/base";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {$accordionListItemIcon, $listItem} from "../../shared/styles.ts";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {NETWORK_SETTINGS_NAVIGATIONS} from "./NetworkSettings.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";

export const LanSettings = () => {

    const fetch = async (hubId: string) => readFirebase(`devices/${hubId}/desired/configs/networks/lan`);

    const update = (hubId: string, obj: NetworkLan) => updateFirebase(`devices/${hubId}/desired/configs/networks/lan`, obj);


    const {selectedHubId, setIsLoading} = useStore();

    const [expanded, setExpanded] = useState(false);
    const iconColor = expanded ? palette.green : palette.gray1;

    const [lanSettings, setLanSettings] = useState<NetworkLan>(null);

    const handleDefaultGW = async (defaultGW: string) => {
        const obj = {...lanSettings, defaultGW};
        setLanSettings(obj);
        await update(selectedHubId, obj);
    }

    const handleEnabled = async (val: number) => {
        const obj = {...lanSettings, enabled: val ? 1 : 0 as BooleanType};
        setLanSettings(obj);
        await update(selectedHubId, obj);
    }

    const handlePrio = async (val: number) => {
        const obj = {...lanSettings, prio: +val};
        setLanSettings(obj);
        await update(selectedHubId, obj);
    }

    const handleStaticIp = async (staticIP: string) => {
        const obj = {...lanSettings, staticIP};
        setLanSettings(obj);
        await update(selectedHubId, obj);
    }

    useEffect(() => {
        setIsLoading(true);
        fetch(selectedHubId).then((res: NetworkLan) => {
            setLanSettings(res);
            setIsLoading(false);
        }).catch(err => console.log('NetworkLan', err));
    }, [selectedHubId]);

    return <ListItem.Accordion
        icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
        containerStyle={$listItem}
        content={
            <><IconSvg
                color={iconColor} style={[$accordionListItemIcon]} name={IconName.Lan}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={NETWORK_SETTINGS_NAVIGATIONS.LAN}/></ListItem.Title>
                </ListItem.Content>
            </>
        }
        isExpanded={expanded}
        onPress={() => setExpanded(!expanded)}>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={true}>
            <SwitchRow labelText={'enabled'}
                       showExclamation={false}
                       isEnabled={lanSettings?.enabled === 1}
                       onValueChange={value => handleEnabled(+value)}/>
        </ListItem>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput keyboardType={'numeric'}
                           placeholder={'priority'}
                           value={lanSettings?.prio ? lanSettings?.prio + '' : ''} onChange={handlePrio}
                           title={'priority'}/>
        </ListItem>


        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput
                keyboardType={'numeric'}
                placeholder={'defaultGW'}
                value={lanSettings?.defaultGW} onChange={handleDefaultGW} title={'router'}/>
        </ListItem>

        {/*<ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>*/}
        {/*    <ListItemInput*/}
        {/*        keyboardType={'numeric'}*/}
        {/*        placeholder={'staticIP'}*/}
        {/*        value={lanSettings?.staticIP} onChange={handleStaticIp} title={'staticIP'}/>*/}
        {/*</ListItem>*/}

    </ListItem.Accordion>
}
