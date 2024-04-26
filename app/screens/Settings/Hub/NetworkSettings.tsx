import {TouchableOpacity, View} from "react-native";
import {Screen} from "../../../components/Screen/Screen";
import {$accordionListItemIcon, $listItem, $screenWithPadding} from "../../../shared/styles";
import React, {useState} from "react";
import {palette, spacing} from "../../../theme";
import {ListItem} from "@rneui/base";
import {IconSvg} from "../../../components";
import {IconName} from "../../../assets";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../../components/DividerGradient";
import {navigate} from "../../../navigators";
import {IconSize} from "../../../theme/sizing";
import {WifiSettings} from "./WifiSettings";
import {LanSettings} from "./LanSettings";
import {CellularSettings} from "./CellularSettings";

export enum NETWORK_SETTINGS_NAVIGATIONS {
    Wifi = 'wifi',
    LAN = 'lan',
    GSM = 'gsm'
}

export const NetworkSettings = () => {
    const [expanded, setExpanded] = useState(false);

    const iconColor = expanded ? palette.green : palette.gray1;

    return (<Screen style={{}}>
        <WifiSettings/>
        <DividerGradient/>

        <LanSettings/>
        <DividerGradient/>

        <CellularSettings/>
        <DividerGradient/>

    </Screen>)
}