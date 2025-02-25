import {StyleSheet, Text, TextStyle, TouchableOpacity, View} from "react-native";
import {$textSmallGray, $textSmallWhite, $textWhite} from "../../shared/styles.ts";
import React from "react";
import {palette, spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {isRTL} from "../../i18n";

export interface MultiButtonProps {
    title: string;
    buttons: { value: any, label: string, icon?: boolean }[];
    values: any[];
    column?: boolean;
    onPress: (values: string[]) => any;
}

export const MultiButton = ({title, buttons, values, onPress, column = false}: MultiButtonProps) => {

    const {t} = useTranslation();
    const handleOnPress = (pressed: any) => {
        const newValues = [...values];
        const index = newValues.indexOf(pressed);
        if (index === -1) {
            newValues.push(pressed);
        } else {
            newValues.splice(index, 1);
        }
        onPress(newValues);
    }

    return (
        <View style={column ? styles.containerColumn : styles.containerRow}>
            <Text style={styles.title}>{t(title)}</Text>
            <View style={styles.buttons}>
                {buttons.map((button, index) => {
                    const isSelected = values?.includes(button.value);
                    return (
                        <TouchableOpacity
                            style={isSelected ? styles.selectedButton : styles.defaultButton}
                            key={button.value || index}
                            onPress={() => handleOnPress(button.value)}>
                            <Text style={isSelected ? $textSmallWhite : $textSmallGray}>
                                {t(button.label)}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    containerRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    containerColumn: {
        flexDirection: "column",
        alignItems: "center",
        flex: 1,
    },
    title: {
        ...$textWhite,
        alignSelf: isRTL ? 'flex-end' : 'flex-start',
        paddingRight: spacing.sm,
    },
    buttons: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    defaultButton: {
        paddingHorizontal: spacing.xs,
        marginHorizontal: spacing.xxxs,
        marginVertical: spacing.xs,
        color: palette.white,
        borderRadius: 2,
        borderWidth: 1,
        alignContent: 'center',
        justifyContent: 'center',
        alignItems: "center",
        backgroundColor: palette.blackLight,
        borderColor: palette.gray4
    },
    selectedButton: {
        paddingHorizontal: spacing.xs,
        marginHorizontal: spacing.xxxs,
        marginVertical: spacing.xs,
        color: palette.white,
        borderRadius: 2,
        borderWidth: 1,
        alignContent: 'center',
        justifyContent: 'center',
        alignItems: "center",
        backgroundColor: palette.green2,
        borderColor: palette.gray4
    }
});


