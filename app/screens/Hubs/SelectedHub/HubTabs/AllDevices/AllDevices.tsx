import React, {useEffect, useRef, useState, useCallback, useMemo} from "react";
import {AddDevicesButton, AddDeviceState} from "./AddDeviceState";
import {useStore} from "../../../../../store/app.store";
import {Alert, FlatList, SafeAreaView, StyleSheet, Text, View} from "react-native";
import {spacing} from "../../../../../theme";
import {$screenPadding} from "../../../../../shared/styles";
import {useZoneHelper} from "../../../../../hooks/useZoneHelper";
import {useApiService} from "../../../../../services/api.service";
import {cacheStorage} from "../../../../../storage.ts";

import DeviceItem from "../../../../../components/DeviceItem";
import SirenItem from "../../../../../components/SirenItem";

const CACHE_KEY = 'reportedZonesCache';

export const AllDevices = () => {
    const {selectedHubId, loadSirens, sirens} = useStore();
    const {getReportedZones, getSirensWireless} = useApiService();
    const {zonesWithPartitions} = useZoneHelper();
    const [showAddDevices, setShowAddDevices] = useState(true);
    const [allDevices, setAllDevices] = useState<any[]>([]);
    const [reportedZones, setReportedZones] = useState(null);
    const initialized = useRef(false);
    useEffect(() => {
        if (!initialized.current) {
            initialized.current = true;
        }
        setAllDevices(zonesWithPartitions.concat(sirens));
    }, [zonesWithPartitions, sirens]);


    useEffect(() => {
        if (!sirens) {
            loadSirens();
        }
    }, []);

    useEffect(() => {
    }, [allDevices]);

    useEffect(() => {
        setShowAddDevices(!!selectedHubId && allDevices.length === 0);
    }, [selectedHubId, allDevices]);

    useEffect(() => {
        const fetchReportedZones = async () => {
            if (!selectedHubId) return;
            const cacheKey = `${CACHE_KEY}_${selectedHubId}`;
            try {
                const cachedData = await cacheStorage.getString(cacheKey);
                if (cachedData) {
                    setReportedZones(cachedData);
                    // console.log('✅ Loaded reported zones from cache:', cachedData);
                    return;
                }
                const res = await getReportedZones(selectedHubId);
                setReportedZones(res);
                await cacheStorage.set(cacheKey, res);
            } catch (err) {
                console.error('❌ Error fetching or caching reported zones:', err);
            }
        };
        fetchReportedZones();
    }, [selectedHubId, getReportedZones]);

    const handleOnPressDevice = useCallback((item) => {
        // const mode = PicCodeMode.enter;
        // const pinCodeParamFs: PinCodeScreenParams = {hubId, mode};
        // navigate(SCREENS.PinCode, pinCodeParamFs);
    }, []);

    const renderDeviceItem = useCallback(({item}) => {
        if (item.zone) {
            return <DeviceItem items={reportedZones} item={item} onPress={handleOnPressDevice}/>
        }
        if (item.sirenID) {
            return <SirenItem item={item} onPress={handleOnPressDevice}/>
        }
    }, [reportedZones, handleOnPressDevice]);

    const keyExtractor = useCallback((item, index) => index.toString(), []);

    if (showAddDevices) {
        return <AddDeviceState/>;
    }

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={allDevices}
                showsVerticalScrollIndicator
                renderItem={renderDeviceItem}
                keyExtractor={keyExtractor}
            />
            {selectedHubId && (
                <View style={styles.addButton}>
                    <AddDevicesButton/>
                </View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingBottom: spacing.xxl,
        paddingTop: spacing.md,
    },
    addButton: {
        ...$screenPadding,
        height: 0,
    },
});
