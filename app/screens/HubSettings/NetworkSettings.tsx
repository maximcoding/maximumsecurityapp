import {$flex1} from "../../shared/styles.ts";
import React, {useState} from "react";
import {palette} from "../../theme";
import {ScreenX} from "../../components";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {WifiSettings} from "./WifiSettings.tsx";
import {LanSettings} from "./LanSettings.tsx";
import {CellularSettings} from "./CellularSettings.tsx";

export enum NETWORK_SETTINGS_NAVIGATIONS {
    Wifi = 'wifi',
    LAN = 'lan',
    GSM = 'gsm'
}

export const NetworkSettings = () => {
    const [expanded, setExpanded] = useState(false);

    const iconColor = expanded ? palette.green : palette.gray1;

    return (<ScreenX preset={"scroll"} contentContainerStyle={$flex1}>
        <WifiSettings/>
        <DividerGradient/>

        <LanSettings/>
        <DividerGradient/>

        <CellularSettings cellularId={'01'}/>
        <DividerGradient/>

        <CellularSettings cellularId={'02'}/>
        <DividerGradient/>

    </ScreenX>)
}
