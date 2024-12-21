import {palette, spacing} from "../../../../../theme";
import {StyleProp, StyleSheet, Switch, View} from "react-native";
import {ImageSvg} from "../../../../../assets";
import React from "react";
import {useTranslation} from "react-i18next";
import {TextLabel} from "./TextLabel";
import {$inputHeight, $zoneFeaturesRow} from "./styles";
import {isEnabled} from "react-native/Libraries/Performance/Systrace";

export interface SwitchRowProps {
    styles?: StyleProp<any>[];
    labelText: string;
    disabled?: boolean;
    showExclamation?: boolean;
    isEnabled: boolean;
    onValueChange: (value: boolean) => void;
}

export const SwitchRow = (props: SwitchRowProps) => {

    const {showExclamation, labelText, isEnabled} = props;
    const {t} = useTranslation();

    const toggleSwitch = () => {
        if (props.disabled) {
            return;
        }
        const {onValueChange} = props;
        onValueChange(!isEnabled);
    }


    return (<View style={[$zoneFeaturesRow, props.styles]}>

        {labelText && <TextLabel text={t(labelText)} style={{flex: 1}}/>}

        <View style={styles.rightContent}>

            {showExclamation && <View style={styles.mark}>
                <ImageSvg.Exclamation/>
            </View>}

            <View style={[styles.switchContainer, {backgroundColor: isEnabled ? palette.green2 : palette.gray2}]}>
                <Switch
                    disabled={props?.disabled}
                    style={{...styles.switch, right: isEnabled ? 0 : -4}}
                    trackColor={{false: palette.transparent, true: palette.transparent}}
                    thumbColor={isEnabled ? palette.white : palette.white}
                    ios_backgroundColor={palette.gray2}
                    onValueChange={toggleSwitch}
                    value={isEnabled}/>
            </View>

        </View>

    </View>)
}
const styles = StyleSheet.create({
    mark: {
        paddingHorizontal: spacing.sm
    },
    rightContent: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    switchContainer: {
        backgroundColor: palette.gray2,
        borderRadius: 60,
        paddingHorizontal: 8,
        height: 36,
        minWidth: 60,
        maxWidth: 60,
    },
    switch: {
        top: 4,
        transform: [{scale: 1.5}]
    }
})

