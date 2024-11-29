import {View} from "react-native";
import {$rowCenter} from "../../shared/styles.ts";
import {RedButton} from "./RedButton.tsx";
import React from "react";
import {useTranslation} from "react-i18next";


export interface RemoveButtonProp {
    title?: string;
    onPress: () => any;
    disabled?: boolean;
}

export const RemoveButton = ({title, onPress, disabled}: RemoveButtonProp) => {

    const {t} = useTranslation();

    return <View style={$rowCenter}>
        <RedButton disabled={disabled}
                   title={t(title ? title : "remove")} onPress={onPress}/>
    </View>
}
