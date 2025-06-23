import React, {useState} from "react";
import {palette} from "../../theme";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {WifiSettings} from "./WifiSettings.tsx";
import {LanSettings} from "./LanSettings.tsx";
import {CellularSettings} from "./CellularSettings.tsx";
import {ScrollView} from "react-native-gesture-handler";

export enum NETWORK_SETTINGS_NAVIGATIONS {
    Wifi = 'wifi',
    LAN = 'lan',
    GSM = 'gsm'
}

export const NetworkSettings = (props) => {
    const [expanded, setExpanded] = useState(false);

    const iconColor = expanded ? palette.green : palette.gray1;

    return (<ScrollView>
        <WifiSettings {...props}/>
        <DividerGradient/>

        <LanSettings/>
        <DividerGradient/>

        <CellularSettings cellularId={'01'}/>
        <DividerGradient/>

        <CellularSettings cellularId={'02'}/>
        <DividerGradient/>

    </ScrollView>)
}
