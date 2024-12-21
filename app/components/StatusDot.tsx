import {StyleSheet, View} from "react-native";
import {palette} from "../theme";
import React from "react";

export enum StatusEnum {
    Online,
    Offline,
    Pending,
    Unknown
}


export const StatusColorMap = {
    [StatusEnum.Online]: palette.green,
    [StatusEnum.Offline]: palette.orange,
    [StatusEnum.Pending]: palette.yellow,
    [StatusEnum.Unknown]: palette.gray4
}

export interface StatusDotProps {
    status?: StatusEnum;
}
export const StatusDot = (props: StatusDotProps) => <View
    style={[styles.circle, {backgroundColor: StatusColorMap[props.status]}]}></View>

const styles = StyleSheet.create({
    circle: {
        position: 'absolute',
        bottom: 0,
        right: 2,
        borderRadius: 20,
        height: 10,
        width: 10
    }
})
