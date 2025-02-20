import {readFirebase, updateFirebase} from "../../services/api.service.ts";
import {BooleanType} from "../../types/device.ts";
import {useStore} from "../../store/app.store.ts";
import React, {useCallback, useEffect, useState} from "react";
import {spacing} from "../../theme";
import {ListItem} from "@rneui/base";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";
import {CentralStation, CentralStations} from "../../types/centralStations.ts";
import {KeyboardType, StyleSheet, View} from "react-native";
import {Loader} from "../../components/Loader.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {$listItem} from "../../shared/styles.ts";
import {ScrollView} from "react-native-gesture-handler";

import {ListItemInput as UnmemoizedListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import {cacheStorage} from "../../storage.ts";


const CACHE_KEY_PREFIX = "centralStations_";

export const CentralStationsScreen = () => {

    // Memoize ListItemInput to avoid unnecessary re-renders
    const ListItemInput = React.memo(UnmemoizedListItemInput);


    const objectId = "01";
    const {selectedHubId, setIsLoading, isLoading} = useStore();

    const [data, setData] = useState<CentralStations>();
    const [object, setObject] = useState<CentralStation>();

    const fetchCentralStations = async (hubId: string) => {
        const cacheKey = `${CACHE_KEY_PREFIX}${hubId}`;
        try {
            setIsLoading(true);

            // 1️⃣ Try to get cached data
            const cachedData = await cacheStorage.getString(cacheKey); // ✅ Await directly

            if (cachedData) {
                const parsedData = JSON.parse(cachedData);
                setData(parsedData);
                setObject(parsedData[objectId]);
                return;
            }

            // 2️⃣ Fetch from Firebase if no cache
            const centralStationsData = await readFirebase(`devices/${hubId}/desired/configs/centralStations`);
            setData(centralStationsData);
            setObject(centralStationsData[objectId]);

            // 3️⃣ Store in cache
            await cacheStorage.set(cacheKey, centralStationsData);

        } catch (error) {
            console.error("❌ Error fetching central stations:", error);
        } finally {
            setIsLoading(false);
        }
    };



    const updateCentralStations = async (updatedData: CentralStations) => {
        try {
            setData(updatedData);
            await updateFirebase(
                `devices/${selectedHubId}/desired/configs/centralStations`,
                updatedData
            );
        } catch (error) {
            console.error("Error updating central stations:", error.message);
        }
    };

    const updateCentralStation = async (updatedStation: CentralStation) => {
        try {
            const updatedData = {...data, [objectId]: updatedStation};
            setData(updatedData);
            setObject(updatedStation);
            await updateFirebase(
                `devices/${selectedHubId}/desired/configs/centralStations/${objectId}`,
                updatedStation
            );
        } catch (error) {
            console.error("Error updating central station:", error.message);
        }
    };

    const handleFieldUpdate = async (field: keyof CentralStation, value: any) => {
        try {
            const updatedStation = {...object, [field]: value};
            await updateCentralStation(updatedStation);
        } catch (error) {
            console.error(`Error updating ${field}:`, error.message);
        }
    };

    const handleStationsFieldUpdate = async (field: keyof CentralStations, value: any) => {
        try {
            const updatedStations = {...data, [field]: value};
            await updateCentralStations(updatedStations);
        } catch (error) {
            console.error(`Error updating ${field}:`, error.message);
        }
    };

    useEffect(() => {
        fetchCentralStations(selectedHubId);
    }, [selectedHubId]);

    const renderListItemInput = useCallback(
        (
            title: string,
            field: keyof CentralStations | keyof CentralStation,
            keyboardType: KeyboardType = "default",
            maxLength: number = 0,
            isPassword: boolean = false,
            placeholder: string = "",
            value: any,
            updateHandler: (
                field: keyof CentralStations | keyof CentralStation,
                value: any
            ) => Promise<void>
        ) => (
            <ListItem containerStyle={styles.listItem}>
                <ListItemInput
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    placeholder={placeholder}
                    value={value + ""}
                    onChange={(value) =>
                        updateHandler(field, keyboardType === "numeric" ? Number(value) : value)
                    }
                    title={title}
                    isPassword={isPassword}
                />
                <DividerGradient/>
            </ListItem>
        ),
        [data, object]
    );

    const renderSwitchRow = (labelText: string, field: keyof CentralStation) => (
        <ListItem containerStyle={styles.listItem}>
            <SwitchRow
                labelText={labelText}
                showExclamation={false}
                isEnabled={object?.[field] === 1}
                onValueChange={(value) => handleFieldUpdate(field, value ? 1 : 0 as BooleanType)}
            />
        </ListItem>
    );

    return (<ScrollView>
            {isLoading && <Loader/>}
            {renderListItemInput('eventCloseTime', 'eventCloseTime', 'numeric', 3, false, '', data?.eventCloseTime, handleStationsFieldUpdate)}
            <DividerGradient/>
            {renderListItemInput('retryCount', 'retryCount', 'numeric', 3, false, '', data?.retryCount, handleStationsFieldUpdate)}
            <DividerGradient/>
            {renderListItemInput('retryInterval', 'retryInterval', 'numeric', 3, false, '', data?.retryInterval, handleStationsFieldUpdate)}
            <DividerGradient/>
            {renderSwitchRow('enabled', 'enabled')}
            <DividerGradient/>
            {renderListItemInput('account', 'account', 'default', 0, false, 'account', object?.account, handleFieldUpdate)}
            <DividerGradient/>
            {renderSwitchRow('encryptedAES', 'encryptedAES')}
            <DividerGradient/>
            {renderSwitchRow('incTimeStamp', 'incTimeStamp')}
            <DividerGradient/>
            {renderListItemInput('address', 'ipAddr', 'default', 0, false, 'ipAddr', object?.ipAddr, handleFieldUpdate)}
            <DividerGradient/>
            {renderListItemInput('nameLow', 'name', 'default', 0, false, 'nameLow', object?.name, handleFieldUpdate)}
            <DividerGradient/>
            {renderListItemInput('port', 'port', 'numeric', 0, false, 'port', object?.port, handleFieldUpdate)}
            <DividerGradient/>
            {renderListItemInput('pswAES', 'pswAES', 'numeric', 0, true, '****', object?.pswAES, handleFieldUpdate)}
            <DividerGradient/>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    listItem: {...$listItem, paddingVertical: spacing.xxs},
});
