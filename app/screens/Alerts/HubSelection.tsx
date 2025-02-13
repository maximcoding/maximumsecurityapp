import React, {FC, useEffect, useState} from "react";
import { Image, Text, TouchableOpacity, View, FlatList, Modal } from "react-native";
import { useTranslation } from "react-i18next";
import { useStore } from "../../store/app.store.ts";
import { palette, spacing } from "../../theme";
import { IconSize } from "../../theme/sizing.ts";
import { ImagePng } from "../../assets";
import { ChevronIcon, ChevronIconDir } from "../../components/Header/ChevronIcon.tsx";
import { responsiveSize } from "../../utils/responsive.ts";
import {
    $borderRadius,
    $rowCenter,
    $screenPadding,
    $text,
    $textBold,
    $textSmall,
    $textWhite,
} from "../../shared/styles.ts";

const HubSelection: FC<any> = () => {
    const { t } = useTranslation();
    const { selectedHubId, selectedHubName, hubs, selectHub } = useStore();
    const [isArmed, setIsArmed] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [visibleList, setVisibleList] = useState(false);

    const handleHubPress = () => setVisibleList(true);

    const handleHubChange = (hubId: string) => {
        setIsLoading(true);
        selectHub(hubId);
        setTimeout(() => setIsLoading(false), 100);
        setVisibleList(false);
    };

    return (
        <View>
            <TouchableOpacity
                onPress={handleHubPress}
                style={[$screenPadding, styles.buttonContainer]}
                accessibilityLabel="Select Hub"
            >
                <Image source={isArmed ? ImagePng.ArmedHub : ImagePng.DisarmedHub} style={styles.image} />
                <View>
                    <View style={$rowCenter}>
                        <View style={styles.textContainer}>
                            <Text style={[$textWhite, $textBold]}>{selectedHubId}</Text>
                        </View>
                        <ChevronIcon direction={ChevronIconDir.down} size={IconSize.BackButton} />
                    </View>
                    <Text
                        style={[$rowCenter, $textSmall, styles.statusText(isArmed)]}
                    >
                        {isArmed ? t("armed") : t("disarmed")}
                    </Text>
                </View>
            </TouchableOpacity>
            <Modal
                visible={visibleList}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setVisibleList(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <TouchableOpacity onPress={() => setVisibleList(false)} style={styles.closeButton}>
                            <Text style={styles.closeButtonText}>{t("x")}</Text>
                        </TouchableOpacity>
                        <FlatList
                            data={hubs}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={item.id === selectedHubId ? styles.selectedItem : styles.listItem}
                                    onPress={() => handleHubChange(item.id)}
                                >
                                    <Text style={styles.listItemText}>{item.name}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default HubSelection;

const styles = {
    buttonContainer: {
        flexDirection: "row",
        alignSelf: "center",
    },
    textContainer: {
        paddingHorizontal: spacing.md,
    },
    statusText: (isArmed: boolean) => ({
        paddingHorizontal: spacing.md,
        color: isArmed ? palette.orange : palette.green,
    }),
    modalContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    modalContent: {
        backgroundColor: palette.black,
        borderRadius: $borderRadius,
        padding: spacing.md,
        width: "80%",
    },
    listItem: {
        padding: spacing.xs,
    },
    selectedItem: {
        padding: spacing.xs,
        backgroundColor: palette.gray2,
    },
    listItemText: {
        ...$text,
        color: palette.white,
    },
    closeButton: {
        alignItems: "flex-end",
        paddingVertical: spacing.xs,
        paddingBottom: spacing.md,
    },
    closeButtonText: {
        color: palette.white,
    },
    image: {
        height: responsiveSize(30),
        width: responsiveSize(30),
    },
};
