import DeviceItem from "../../../../../components/DeviceItem";
import React, {useEffect, useRef, useState, useCallback, useMemo} from "react";
import {AddDevicesButton, AddDeviceState} from "./AddDeviceState";
import {useStore} from "../../../../../store/app.store";
import {Alert, FlatList, SafeAreaView, StyleSheet, View} from "react-native";
import {spacing} from "../../../../../theme";
import {$screenPadding} from "../../../../../shared/styles";
import {useZoneHelper} from "../../../../../hooks/useZoneHelper";
import {Loader} from "../../../../../components/Loader";
import {useApiService} from "../../../../../services/api.service";
import AsyncStorage from "@react-native-async-storage/async-storage";


const CACHE_KEY = 'reportedZonesCache';

export const AllDevices = () => {
    const {selectedHubId} = useStore();
    const {getReportedZones} = useApiService();
    const {zonesWithPartitions} = useZoneHelper();
    const [showAddDevices, setShowAddDevices] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    const [allDevices, setAllDevices] = useState<any[]>([]);
    const [reportedZones, setReportedZones] = useState(null);
    const initialized = useRef(false);

    useEffect(() => {
        if (!initialized.current) {
            initialized.current = true;
        }
        setAllDevices(zonesWithPartitions);
    }, [zonesWithPartitions]);

    useEffect(() => {
        setShowAddDevices(!!selectedHubId && allDevices.length === 0);
    }, [selectedHubId, allDevices]);

    useEffect(() => {
        const fetchReportedZones = async () => {
            if (!selectedHubId) return;

            const cacheKey = `${CACHE_KEY}_${selectedHubId}`;

            try {
                // Try to get cached data
                const cachedData = await AsyncStorage.getItem(cacheKey);
                if (cachedData) {
                    setReportedZones(JSON.parse(cachedData));
                } else {
                    // Fetch data from the API
                    setIsLoading(true);
                    const res = await getReportedZones(selectedHubId);
                    setReportedZones(res);
                    // Cache the fetched data
                    await AsyncStorage.setItem(cacheKey, JSON.stringify(res));
                }
            } catch (err) {
                console.log('Error fetching or caching reported zones:', err);
            }
            setIsLoading(false);
        };

        fetchReportedZones();
    }, [selectedHubId, getReportedZones]);

    const handleOnPressDevice = useCallback((item) => {
        // const mode = PicCodeMode.enter;
        // const pinCodeParamFs: PinCodeScreenParams = {hubId, mode};
        // navigate(SCREENS.PinCode, pinCodeParamFs);
    }, []);

    const renderItem = useCallback(({item}) => (
        <DeviceItem reportedZones={reportedZones} item={item} onPress={handleOnPressDevice}/>
    ), [reportedZones, handleOnPressDevice]);

    const keyExtractor = useCallback((item, index) => index.toString(), []);

    if (showAddDevices) {
        return <AddDeviceState/>;
    }

    return (
        <SafeAreaView style={styles.container}>
            {/*{isLoading && <Loader/>}*/}
            <FlatList
                data={allDevices}
                showsVerticalScrollIndicator
                renderItem={renderItem}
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
