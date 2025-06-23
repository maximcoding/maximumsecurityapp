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

import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import {cacheStorage} from "../../storage.ts";
import debounce from "../../utils/debounce.ts";
import {Screen} from "../../components/Screen/Screen.tsx";


const CACHE_KEY_PREFIX = "centralStations_";

export const CentralStationsScreen = () => {

    const objectId = "01";
    const {selectedHubId, setIsLoading, isLoading} = useStore();

    const [data, setData] = useState<CentralStations>();
    const [object, setObject] = useState<CentralStation>();

    const fetchCentralStations = async (hubId: string) => {
        const cacheKey = `${CACHE_KEY_PREFIX}${hubId}`;
        try {
            setIsLoading(true);

            // 1️⃣ Try to get cached data
            const cachedData: CentralStations = await cacheStorage.getString(cacheKey); // ✅ Await directly

            if (cachedData) {
                setData(cachedData);
                setObject(cachedData[objectId]);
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
            const call = async () => await updateFirebase(`devices/${selectedHubId}/desired/configs/centralStations`, updatedData);
            debounce(call(), 400);
        } catch (error) {
            console.error("Error updating central stations:", error.message);
        }
    };

    const updateCentralStation = async (updatedStation: CentralStation) => {
        try {
            const updatedData = {...data, [objectId]: updatedStation};
            setData(updatedData);
            setObject(updatedStation);
            const call = async () => await  updateFirebase(`devices/${selectedHubId}/desired/configs/centralStations/${objectId}`, updatedStation);
            debounce(call(), 400);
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
            <View>
                <ListItem containerStyle={styles.listItem}>
                    <ListItemInput
                        keyboardType={'numeric'}
                        maxLength={3}
                        placeholder={''}
                        value={data?.eventCloseTime + ''}
                        onChange={(value) => handleStationsFieldUpdate('eventCloseTime', Number(value))}
                        title={'eventCloseTime'}
                    />
                </ListItem>
                <DividerGradient/>

                <ListItem containerStyle={styles.listItem}>
                    <ListItemInput
                        keyboardType={'numeric'}
                        maxLength={3}
                        placeholder={''}
                        value={data?.retryCount + ''}
                        onChange={(value) => handleStationsFieldUpdate('retryCount', Number(value))}
                        title={'retryCount'}
                    />
                </ListItem>
                <DividerGradient/>

                <ListItem containerStyle={styles.listItem}>
                    <ListItemInput
                        keyboardType={'numeric'}
                        maxLength={3}
                        placeholder={''}
                        value={data?.retryInterval ? data?.retryInterval + '' : ''}
                        onChange={(value) => handleStationsFieldUpdate('retryInterval', Number(value))}
                        title={'retryInterval'}
                    />
                </ListItem>
                <DividerGradient/>
            </View>

            <ListItem containerStyle={styles.listItem}>
                <SwitchRow
                    labelText={'enabled'}
                    showExclamation={false}
                    isEnabled={object?.enabled === 1}
                    onValueChange={(value) => handleFieldUpdate('enabled', value ? 1 : 0 as BooleanType)}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItem}>
                <ListItemInput
                    placeholder={'account'}
                    value={object?.account}
                    onChange={(value) => handleFieldUpdate('account', value)}
                    title={'account'}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItem}>
                <SwitchRow
                    labelText={'encryptedAES'}
                    showExclamation={false}
                    isEnabled={object?.encryptedAES === 1}
                    onValueChange={(value) => handleFieldUpdate('encryptedAES', value ? 1 : 0 as BooleanType)}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItem}>
                <SwitchRow
                    labelText={'incTimeStamp'}
                    showExclamation={false}
                    isEnabled={object?.incTimeStamp === 1}
                    onValueChange={(value) => handleFieldUpdate('incTimeStamp', value ? 1 : 0 as BooleanType)}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItem}>
                <ListItemInput
                    placeholder={'ipAddr'}
                    value={object?.ipAddr}
                    onChange={(value) => handleFieldUpdate('ipAddr', value)}
                    title={'address'}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItem}>
                <ListItemInput
                    placeholder={'nameLow'}
                    value={object?.name || ''}
                    onChange={(value) => handleFieldUpdate('name', value)}
                    title={'nameLow'}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItem}>
                <ListItemInput
                    keyboardType={'numeric'}
                    placeholder={'port'}
                    value={object?.port ? object?.port + '' : ''}
                    onChange={(value) => handleFieldUpdate('port', Number(value))}
                    title={'port'}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={styles.listItem}>
                <ListItemInput
                    placeholder={'****'}
                    isPassword={true}
                    keyboardType={'numeric'}
                    value={object?.pswAES}
                    onChange={(value) => handleFieldUpdate('pswAES', value)}
                    title={'pswAES'}
                />
            </ListItem>
            <DividerGradient/>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    listItem: {...$listItem, paddingVertical: spacing.xxs},
});
