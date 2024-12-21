import React, {useCallback, useEffect, useState} from 'react';
import {Alert, Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {$listItem, $screenPadding, $textMiniWhite, $textSmallWhite, $textTinyWhite} from "../shared/styles";
import {spacing} from "../theme";
import {DeviceStatus} from "../types/device";
import {Zone} from "../types/zone";
import {IconName, ImagePng} from "../assets";
import {IconSvg} from "./IconSvg";
import {responsiveSize} from "../utils/responsive";
import {ListItemTitle} from "./ListItem/ListItemTitle";
import {ListItem} from "@rneui/base";
import {navigate} from "../navigators";
import {SCREENS} from "../screens";
import {ListItemSubtitle} from "./ListItem/ListItemSubTitle";
import {ChevronIcon, ChevronIconDir} from "./Header/ChevronIcon";
import {SystemParamPartition} from "../types/systemParams";
import {calculateBattery, getDetectorImage, ID} from "../utils/detector-utils";
import {Divider} from "./Divider";
import SwipeListItem from "./SwipeListItem.tsx";
import {useApiService} from "../services/api.service.ts";
import {useStore} from "../store/app.store.ts";
import {isRTL} from "../i18n";
import {ListItemValue} from "./ListItem/ListItemValue.tsx";
import {useShabbatStatus} from "../hooks/useShabbatStatus.tsx";
import {useTranslation} from "react-i18next";
import {RemoveButton} from "./Buttons/RemoveButton.tsx";
import {DividerGradient} from "./DividerGradient.tsx";
import {ConfirmRemoveModal} from "./Modal/ConfirmRemoveModal.tsx";

export interface DeviceItemProps {
    reportedZones: any;
    item: any;
    status?: DeviceStatus,
    onPress: (event: any) => any;
}

export interface IZoneWithPartitions {
    zone: Zone;
    partitions: SystemParamPartition[];
}


export const DeviceItem = ({item, reportedZones}: DeviceItemProps) => {

    const {t} = useTranslation();
    const [zoneId, setZoneId] = useState(ID(item.zone.id));
    const [battery, setBattery] = useState<number>(null);
    const [signal, setSignal] = useState<number>(null);
    const [isModalVisible, setModalVisible] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<Zone>();
    const {removeZone} = useApiService();
    const {loadZones, selectedHubId} = useStore();
    const {shabbatStatus, getShabbatStatus} = useShabbatStatus();
    const handleZoneFeatures = (zoneId: string) => {
        navigate(SCREENS.ZoneFeatures, {zoneId});
    }

    const detectorImage = getDetectorImage(item.zone);
    const partitionNames = item?.partitions?.map(p => p.name).join(',');

    const renderBattery = () => {
        const res = calculateBattery(battery);
        return <IconSvg name={IconName['Battery' + res]}/>
    }

    const renderSignal = () => {
        if (signal < -120) {
            return <IconSvg name={IconName.Signal0}/>;
        } else if (signal >= -120 && signal <= -100) {
            return <IconSvg name={IconName.Signal20}/>;
        } else if (signal > -100 && signal <= -60) {
            return <IconSvg name={IconName.Signal50}/>;
        } else {
            return <IconSvg name={IconName.Signal0}/>;
        }
    }

    const renderShabbatStatus = (zoneId: string) => {
        // onPress={() => navigate(SCREENS.ShabbatStatusModal, {zoneId})}
        return <ListItem containerStyle={$listItem}>
            <IconSvg name={IconName.ShabbatStatus}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={''} oneLine={true}/></ListItem.Title>
            </ListItem.Content>
            <ListItem.Title><ListItemValue numberOfLines={1}
                                           value={shabbatStatus ? t(shabbatStatus) : '--'}/></ListItem.Title>
        </ListItem>
    }

    useEffect(() => {
        if (reportedZones) {
            const report = reportedZones[zoneId];
            if (report) {
                setBattery(report?.bat);
                setSignal(report?.rssi);
            }
        }
    }, [reportedZones, zoneId]);

    const handleRemove = async (zone: Zone) => {
        setModalVisible(!!zone.id);
        setItemToRemove(zone);
    }
    const hideConfirmModal = () => setModalVisible(false);

    const confirmRemove = async () => {
        try {
            await removeZone(selectedHubId, itemToRemove.id);
            await loadZones();
        } catch (err) {
            Alert.alert("Could not remove zone from device", err?.message);
        }
        hideConfirmModal();
    };

    return (
        <SwipeListItem
            swipeContent={<RemoveButton onPress={() => handleRemove(item?.zone)}/>}>
            <ConfirmRemoveModal
                title={'deviceRemoval'}
                isVisible={isModalVisible}
                removeText={`${item?.zone.name}?`}
                onDismiss={hideConfirmModal}
                onConfirm={confirmRemove}
            />
            <TouchableOpacity key={item?.zone?.id} onPress={() => handleZoneFeatures(item?.zone?.id)}>
                <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.xs}]}>
                    <Image source={detectorImage || ImagePng.HubBlack}
                           style={detectorImage ? styles.image : styles.hubImage}/>
                    <ListItem.Content style={{right: 10}}>
                        <ListItem.Title><ListItemTitle title={item?.zone?.name}/></ListItem.Title>
                        <ListItem.Subtitle><ListItemSubtitle
                            style={[$textTinyWhite]}
                            title={partitionNames}/>
                        </ListItem.Subtitle>
                        <View style={styles.icons}>
                            <View style={styles.battery}>
                                {renderBattery()}
                            </View>
                            <View>
                                {renderSignal()}
                            </View>
                        </View>
                    </ListItem.Content>
                    <View style={$screenPadding}>
                        <ChevronIcon direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right} size={24}
                                     disabled={true}/>
                    </View>
                </ListItem>
                <DividerGradient styles={$screenPadding}/>
            </TouchableOpacity>
        </SwipeListItem>
    );
};

export default DeviceItem;

const styles = StyleSheet.create({
    image: {
        height: responsiveSize(30),
        width: responsiveSize(35),
    },
    hubImage: {
        height: responsiveSize(30),
        width: responsiveSize(30),
        marginHorizontal: 10
    },
    battery: {
        paddingTop: spacing.xxs,
        paddingRight: spacing.xs
    },
    icons: {
        flexDirection: 'row',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
    },
    container: {}
});
