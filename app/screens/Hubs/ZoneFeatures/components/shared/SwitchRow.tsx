import {palette, spacing} from "../../../../../theme";
import {StyleProp, StyleSheet, Switch, View} from "react-native";
import {ImageSvg} from "../../../../../assets";
import React from "react";
import {useTranslation} from "react-i18next";
import {TextLabel} from "./TextLabel";
import {$inputHeight, $zoneFeaturesRow} from "./styles";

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
                    style={styles.switch}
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
        paddingHorizontal:
        spacing.xs
    },
    rightContent: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    switchContainer: {
        ...$inputHeight,
        backgroundColor: palette.gray2,
        borderRadius: 60,
        paddingHorizontal: 2,
    },
    switch: {margin: 2, transform: [{scaleX: 1.3}, {scaleY: 1.3}]}
})

