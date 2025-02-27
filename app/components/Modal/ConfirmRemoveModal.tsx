import {ConfirmModal} from "./ConfirmModal.tsx";
import {StyleSheet, Text, TextStyle, View} from "react-native";
import React from "react";
import {useTranslation} from "react-i18next";
import {$rowCenter, $text, $textSemiBold, $textSmall} from "../../shared/styles.ts";
import {spacing} from "../../theme";

export const ConfirmRemoveModal = ({
                                       title,
                                       isVisible,
                                       onDismiss,
                                       onConfirm,
                                       removeText = '',
                                       areYouSureText = '',
                                   }) => {

    const {t} = useTranslation();

    return (
        <ConfirmModal
            isVisible={isVisible}
            title={title}
            onConfirm={onConfirm}
            onDismiss={onDismiss}>
            <View style={[{alignSelf: 'center'}]}>
                <Text style={styles.areYouSureText}>
                    {areYouSureText || t("areYouSureYouWantToRemove")}
                </Text>
                <Text style={styles.removeItemText}>
                    {removeText}
                </Text>
            </View>
        </ConfirmModal>
    )
};

const styles = StyleSheet.create({
    areYouSureText: {
        ...$text,
        marginTop: spacing.sm,
        lineHeight: 16,
    } as TextStyle,
    removeItemText: {
        ...$text,
        ...$textSemiBold,
    } as TextStyle
})


