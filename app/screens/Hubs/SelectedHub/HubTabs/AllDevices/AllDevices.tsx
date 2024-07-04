import DeviceItem from "../../../../../components/DeviceItem";
import React, {useEffect, useRef, useState} from "react";
import {AddDevicesButton, AddDeviceState} from "./AddDeviceState";
import {useStore} from "../../../../../store/app.store";
import {Alert, FlatList, SafeAreaView, StyleSheet, View} from "react-native";
import {spacing} from "../../../../../theme";
import {$screenPadding} from "../../../../../shared/styles";
import {useZoneHelper} from "../../../../../hooks/useZoneHelper";
import {Loader} from "../../../../../components/Loader";
import {useApiService} from "../../../../../services/api.service";

export const AllDevices = () => {

    const {zones, selectedHubId, partitions} = useStore();
    const {getReportedZones} = useApiService();
    const {zonesWithPartitions} = useZoneHelper();
    const [showAddDevices, setShowAddDevices] = useState(true);
    const [isLoading, setIsLoading] = useState(!selectedHubId || !zones?.length || !partitions?.length);
    const [allDevices, setAllDevices] = useState<any[]>([]);
    const [reportedZones, setReportedZones] = useState(null);
    const handleOnPressDevice = (item: any) => {
        // const mode = PicCodeMode.enter;
        // const pinCodeParamFs: PinCodeScreenParams = {hubId, mode};
        // navigate(SCREENS.PinCode, pinCodeParamFs);
    }

    const initialized = useRef(false);

    useEffect(() => {
        if (!initialized.current) {
            initialized.current = true
        }
        setIsLoading(false);
        setAllDevices(zonesWithPartitions);
    }, [zones, selectedHubId, partitions, zonesWithPartitions]);

    useEffect(() => {
        setShowAddDevices(selectedHubId && !allDevices?.length);
    }, [selectedHubId, allDevices]);


    useEffect(() => {
        if (selectedHubId) {
            getReportedZones(selectedHubId).then(res => setReportedZones(res)).catch(err => console.log('setReportedZones', err));
        }
    }, [selectedHubId]);

    if (isLoading) {
        return <Loader/>
    }

    if (showAddDevices) {
        return <AddDeviceState/>
    }

    const renderItem = ({item}: any) => <DeviceItem
        reportedZones={reportedZones}
        item={item} onPress={handleOnPressDevice}/>;

    return (<SafeAreaView style={styles.container}>
        <FlatList
            data={allDevices}
            showsVerticalScrollIndicator={true}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
        />
        {selectedHubId &&
            <View style={styles.addButton}>
                <AddDevicesButton/>
            </View>}
    </SafeAreaView>)
}

const styles = StyleSheet.create({
    container: {flex: 1, paddingBottom: spacing.xxl, paddingTop: spacing.md},
    addButton: {...$screenPadding, height: 0}
})


