import {View} from "react-native";
import {$columnCenter} from "../../../../../shared/styles";
import {ImageSvg} from "../../../../../assets";
import React from "react";

export const AddHubState = () => {
    return (<View style={$columnCenter}>
        <ImageSvg.HubQR/>
    </View>)

}
