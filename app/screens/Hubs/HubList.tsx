import {
    Alert,
    Image,
    ImageStyle,
    ScrollView,
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import React, {useEffect, useState} from "react";
import {IconSvg, ScreenX, TextInput} from "../../components";
import {IconName, ImagePng} from "../../assets";
import {responsiveSize} from "../../utils/responsive";
import {palette, spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {DividerGradient} from "../../components/DividerGradient";
import {IconSize} from "../../theme/sizing";
import {
    $flex1,
    $rowCenter,
    $screenPadding,
    $textBold,
    $textSmallWhite,
    $textTiny,
    $textTinyWhite,
} from "../../shared/styles";
import {useStore} from "../../store/app.store";
import {navigate} from "../../navigators";
import {NAVIGATIONS} from "../index";
import {SearchItem} from "../../components/TextInput/SearchItem";
import {CameraImage} from "../../components/CameraImage";
import {useHubName} from "../../hooks/useHubName";
import {HubUnit} from "../../store/devices.store";
import {useApiService} from "../../services/api.service.ts";
import {SystemParams} from "../../types/systemParams.ts";
import {ShabbatModeText} from "../HubSettings/ShabbatMode.tsx";
import {showLast4Digits} from "../../utils";
import SwipeListItem from "../../components/SwipeListItem.tsx";
import {RemoveButton} from "../../components/Buttons/RemoveButton.tsx";
import {ConfirmRemoveModal} from "../../components/Modal/ConfirmRemoveModal.tsx";
import {getTimeAgoLabel} from "../../utils/formatDate.ts";
import {StatusColorMap, StatusDot, StatusEnum} from "../../components/StatusDot.tsx";
import debounce from "../../utils/debounce.ts";

export interface HubListProps {
    navigation: any;
    showSelected: boolean;
}

export const HubsList = ({navigation, showSelected}: HubListProps) => {
    const {t} = useTranslation();
    const {hubName, setDeviceName} = useHubName();
    const {getSysParams} = useApiService();
    const {hubs, removeHubDevice, selectHub, selectedHubId, uid, updateHubName} = useStore();
    const [downloadUrl, setDownloadUrl] = useState("");
    const [hubList, setHubList] = useState<HubUnit[]>([]);
    const [isModalVisible, setModalVisible] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<HubUnit>();
    const [shabbatModeMap, setShabbatModeMap] = useState<{ [key: string]: string }>();
    const [selectedHubName, setSelectedHubName] = useState(hubName);
    const [isEditable, setIsEditable] = useState(false);

    useEffect(() => {
        if (hubName) setDownloadUrl(`images/devices/${selectedHubId}/${selectedHubId}`);
    }, [hubName]);

    useEffect(() => {
        if (hubs?.length) {
            setHubList(hubs);
        }
    }, [hubs]);

    useEffect(() => {
        if (hubList) fetchShabbatModes().catch((e) => Alert.alert(e.message));
    }, [hubList]);

    const fetchShabbatModes = async () => {
        const shabbatMap: { [key: string]: string } = {};
        const promises = hubList?.map(async (hub: HubUnit) => {
            const sysParams: SystemParams = await getSysParams(hub.id);
            if (sysParams?.shabbat) shabbatMap[hub.id] = ShabbatModeText[sysParams.shabbat.mode];
        });
        await Promise.all(promises);
        setShabbatModeMap(shabbatMap);
    };

    const togglePencilClick = () => setIsEditable(!isEditable);

    const handleOnPressHub = (hub: HubUnit) => {
        selectHub(hub.id);
        navigation.goBack();
    };

    const handleRemoveHub = (hub: HubUnit) => {
        setModalVisible(true);
        setItemToRemove(hub);
    };

    const handleSearch = (value: string) => {
        if (!value) return setHubList(hubs);
        const filtered = hubs?.filter(
            (hub) => hub.name?.includes(value.trim()) || hub.id?.includes(value.trim())
        );
        setHubList(filtered);
    };

    const hideConfirmModal = () => setModalVisible(false);

    const confirmRemove = async () => {
        removeHubDevice(itemToRemove?.id);
        hideConfirmModal();
    };

    const changeHubName = async (value: string) => {
        const trimmed = value.trim();
        const call = async () => {
            setSelectedHubName(trimmed);
            try {
                await setDeviceName(uid, selectedHubId, trimmed);
                updateHubName(selectedHubId, trimmed);
                selectHub(selectedHubId);
            } catch (err) {
                console.log("setDeviceName error: ", err.message);
            }
        }
        debounce(call(), 300);
    };

    return (
        <ScreenX preset="scroll" contentContainerStyle={$flex1}
                 safeAreaEdges={["top", "bottom"]}>
            {itemToRemove && <ConfirmRemoveModal
                title={'hubDeviceRemoval'}
                isVisible={isModalVisible}
                removeText={`${itemToRemove?.id || itemToRemove.name}?`}
                onDismiss={hideConfirmModal}
                onConfirm={confirmRemove}
            />}
            {showSelected && <SelectedHubSection
                downloadUrl={downloadUrl}
                isEditable={isEditable}
                selectedHubName={selectedHubName}
                togglePencilClick={togglePencilClick}
                changeHubName={changeHubName}
                onSearch={handleSearch}
                t={t}
            />}
            <DividerGradient/>
            <HubList hubList={hubList}
                     onPressHub={handleOnPressHub}
                     onRemoveHub={handleRemoveHub} t={t}/>
        </ScreenX>
    );
};

// Separate Component for RenderHubSection
const SelectedHubSection = ({
                                downloadUrl,
                                isEditable,
                                selectedHubName,
                                togglePencilClick,
                                changeHubName,
                                onSearch,
                                t,
                            }) => (
    <View style={styles.hubSection}>
        <View style={styles.hubImageContainer}>
            <CameraImage style={styles.cameraImage} downloadUrl={downloadUrl}/>
        </View>
        <View style={$flex1}>
            <View style={$rowCenter}>
                <TextInput
                    editable={isEditable}
                    onChange={changeHubName}
                    value={selectedHubName}
                    shouldFocusInput={isEditable}
                    style={styles.hubNameInput}
                />
                <TouchableOpacity onPress={togglePencilClick} style={$flex1}>
                    <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigate(NAVIGATIONS.AddHubStack)} style={styles.newHubButton}>
                    <Text style={styles.newHubText}>{t("newHub")}</Text>
                    <IconSvg name={IconName.PlusSmall} color={palette.green}/>
                </TouchableOpacity>
            </View>
            <SearchItem
                iconStyle={{display: "none"}}
                containerStyle={styles.searchInput}
                inputStyle={styles.searchInputText}
                placeholderColor={palette.gray0}
                onChange={onSearch}
            />
        </View>
    </View>
);

// Separate Component for RenderList
const HubList = ({hubList, onPressHub, onRemoveHub, t}) => {

    const swipeContent = (hub) => {
        return <View style={$rowCenter}>
            {/*<View style={{paddingHorizontal: spacing.lg}}>*/}
            {/*    <IconSvg name={IconName.File}/>*/}
            {/*</View>*/}
            <RemoveButton onPress={() => onRemoveHub(hub)}/>
        </View>
    }

    const displayTime = (hub: HubUnit) => getTimeAgoLabel(hub.status.disconnTS, t)?.toString();
    const isHubDisconnected = (hub: HubUnit) => hub?.status?.disconnTS > 0 && hub?.status?.disconnRep > 0;
    const colorHubName = (hub: HubUnit) => ({color: isHubDisconnected(hub) ? StatusColorMap[StatusEnum.Offline] : StatusColorMap[StatusEnum.Online]})

    return (<ScrollView style={[$flex1, $screenPadding]}>
        {hubList && hubList.map((hub: HubUnit) => (
            <SwipeListItem key={hub.id} swipeContent={swipeContent(hub)}>
                <View style={styles.hubItem}>
                    <TouchableOpacity onPress={() => onPressHub(hub)} style={styles.hubDetails}>
                        <Image source={ImagePng.HubBlack} style={styles.hubImage}/>
                        <View style={{top: 20, left: 60, position: 'absolute'}}>
                            {<StatusDot status={isHubDisconnected(hub) ? StatusEnum.Offline : StatusEnum.Online}/>}
                        </View>
                        <View>
                            <Text
                                style={[styles.hubText, colorHubName(hub)]}>{hub.name || "..." + showLast4Digits(hub.id)}</Text>
                            {isHubDisconnected(hub) && <Text
                                style={[styles.hubText, $textTiny, {color: palette.gray1}]}>{t('offlineSince')} {displayTime(hub)}</Text>}
                        </View>
                    </TouchableOpacity>
                    <IconSvg name={IconName.File}/>
                </View>
                <DividerGradient/>
            </SwipeListItem>
        ))}
    </ScrollView>);
};

// Separate Component for RenderConfirmModal

const styles = StyleSheet.create({
    hubSection: {
        ...$rowCenter,
        ...$screenPadding,
        paddingTop: spacing.xxl,
        paddingBottom: spacing.md,
    } as ViewStyle,
    hubImageContainer: {
        paddingRight: spacing.md,
        minWidth: 116,
    },
    cameraImage: {
        height: 100,
        width: 100,
    } as ImageStyle,
    hubNameInput: {
        ...$textSmallWhite,
        bottom: 6,
        width: 80,
    } as TextStyle,
    newHubButton: {
        ...$rowCenter,
        top: 2,
    } as ViewStyle,
    newHubText: {
        ...$textSmallWhite,
        padding: spacing.xs,
    } as TextStyle,
    searchInput: {
        height: 44,
        borderRadius: 4,
        backgroundColor: palette.gray4,
    } as ViewStyle,
    searchInputText: {
        color: palette.white,
        paddingTop: 0,
        paddingBottom: 0,
    } as TextStyle,
    hubItem: {
        ...$rowCenter,
        paddingVertical: spacing.sm,
    } as ViewStyle,
    hubDetails: {
        ...$rowCenter,
        flexDirection: "row",
        flex: 1,
    } as ViewStyle,
    hubImage: {
        right: 5,
        height: responsiveSize(35),
        width: responsiveSize(35),
    } as ImageStyle,
    hubText: {
        ...$textBold,
        ...$textSmallWhite,
        paddingHorizontal: spacing.xs,
    } as TextStyle,
    fileIcon: {} as ViewStyle
});
