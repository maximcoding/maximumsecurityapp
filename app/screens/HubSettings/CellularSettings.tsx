import {readFirebase, updateFirebase} from "../../services/api.service.ts";
import {BooleanType, NetworkCellular} from "../../types/device.ts";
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
import {useTranslation} from "react-i18next";

export const CellularSettings = ({cellularId}) => {
    const {t} = useTranslation();
    const fetch = async (hubId: string) => readFirebase(`devices/${hubId}/desired/configs/networks/cellular/${cellularId}`);

    const update = (hubId: string, obj: NetworkCellular) => updateFirebase(`devices/${hubId}/desired/configs/networks/cellular/${cellularId}`, obj);

    const {selectedHubId, setIsLoading} = useStore();

    const [expanded, setExpanded] = useState(false);
    const iconColor = expanded ? palette.green : palette.gray1;

    const [cellularSettings, setCellularSettings] = useState<NetworkCellular>(null);

    const handleApn = async (apn: string) => {
        const obj = {...cellularSettings, apn};
        setCellularSettings(obj);
        await update(selectedHubId, obj);
    }

    const handleEnabled = async (val: number) => {
        const obj = {...cellularSettings, enabled: val ? 1 : 0 as BooleanType};
        setCellularSettings(obj);
        await update(selectedHubId, obj);
    }

    const handlePrio = async (val: number) => {
        const obj = {...cellularSettings, prio: +val};
        setCellularSettings(obj);
        await update(selectedHubId, obj);
    }

    const handlePsw = async (psw: string) => {
        const obj = {...cellularSettings, psw};
        setCellularSettings(obj);
        await update(selectedHubId, obj);
    }

    const handleUser = async (user: string) => {
        const obj = {...cellularSettings, user};
        setCellularSettings(obj);
        await update(selectedHubId, obj);
    }

    useEffect(() => {
        setIsLoading(true);
        fetch(selectedHubId).then((res: NetworkCellular) => {
            setCellularSettings(res);
            setIsLoading(false);
        }).catch(err => console.log('networkCellular e', err));
    }, [selectedHubId]);

    return <ListItem.Accordion
        icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
        containerStyle={$listItem}
        content={
            <><IconSvg
                color={iconColor} style={[$accordionListItemIcon]} name={IconName.Gsm}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={t(NETWORK_SETTINGS_NAVIGATIONS.GSM) + ' ' + cellularId}/></ListItem.Title>
                </ListItem.Content>
            </>
        }
        isExpanded={expanded}
        onPress={() => setExpanded(!expanded)}>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <SwitchRow labelText={'enabled'}
                       showExclamation={false}
                       isEnabled={cellularSettings?.enabled === 1}
                       onValueChange={value => handleEnabled(+value)}/>
        </ListItem>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput
                placeholder={'apn'}
                value={cellularSettings?.apn} onChange={handleApn} title={'apn'}/>
        </ListItem>


        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput keyboardType={'numeric'}
                           placeholder={'priority'}
                           value={cellularSettings?.prio ? cellularSettings?.prio + '' : ''} onChange={handlePrio}
                           title={'priority'}/>
        </ListItem>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput
                placeholder={'****'}
                isPassword={true}
                keyboardType={'numeric'} value={cellularSettings?.psw} onChange={handlePsw} title={'passwordLow'}/>
        </ListItem>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput
                keyboardType={'numeric'}
                placeholder={'user'}
                value={cellularSettings?.user} onChange={handleUser} title={'user'}/>
        </ListItem>

    </ListItem.Accordion>
}
