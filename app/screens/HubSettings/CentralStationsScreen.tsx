import {readFirebase, updateFirebase} from "../../services/api.service.ts";
import {BooleanType} from "../../types/device.ts";
import {useStore} from "../../store/app.store.ts";
import React, {useEffect, useState} from "react";
import {spacing} from "../../theme";
import {ListItem} from "@rneui/base";
import {$listItem} from "../../shared/styles.ts";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import {CentralStation, CentralStations} from "../../types/centralStations.ts";
import {View} from "react-native";
import {Screen} from "../../components/Screen/Screen.tsx";
import {Loader} from "../../components/Loader.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";


export const CentralStationsScreen = () => {

    const objectId = '01';
    const fetch = async (hubId: string) => readFirebase(`devices/${hubId}/desired/configs/centralStations`);

    const updateData = async (hubId: string, data: CentralStations) => {
        await updateFirebase(`devices/${hubId}/desired/configs/centralStations`, data);
    }

    const updateObject = (hubId: string, objectId: string, obj: CentralStation) => updateFirebase(`devices/${hubId}/desired/configs/centralStations/${objectId}`, obj);

    const {selectedHubId, setIsLoading, isLoading} = useStore();

    const [data, setData] = useState<CentralStations>();
    const [object, setObject] = useState<CentralStation>();


    const handleEventCloseTime = async (value: number) => {
        const obj: CentralStations = {...data};
        setData(obj);
        obj.eventCloseTime = Number(value);
        await updateData(selectedHubId, obj);
    }
    const handleRetryCount = async (value: number) => {
        // if (value >= 3 || value <= 7) {
        //     return;
        // }
        const obj: CentralStations = {...data};
        obj.retryCount = Number(value);
        setData(obj);
        await updateData(selectedHubId, obj);
    }
    const handleRetryInterval = async (value: number) => {
        // if (value >= 320 || value <= 120) {
        //     return;
        // }
        const obj: CentralStations = {...data};

        obj.retryInterval = Number(value);
        setData(obj);
        await updateData(selectedHubId, obj);
    }


    // Central Station
    const handleAccount = async (account: string) => {
        const obj: CentralStation = {...object, account};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }
    const handleDialNumber = async (dialNumber: string) => {
        const obj: CentralStation = {...object, dialNumber};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }


    const handleEnabled = async (val: number) => {
        const obj = {...object, enabled: val ? 1 : 0 as BooleanType};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    const handleIncTimeStamp = async (val: number) => {
        const obj: CentralStation = {...object, incTimeStamp: val ? 1 : 0 as BooleanType};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    const handleEncryptedAES = async (val: number) => {
        const obj: CentralStation = {...object, encryptedAES: val ? 1 : 0 as BooleanType};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    const handleIpAddr = async (ipAddr) => {
        const obj: CentralStation = {...object, ipAddr};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    const handlePsw = async (pswAES: string) => {
        const obj: CentralStation = {...object, pswAES};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    const handleName = async (name: string) => {
        const obj: CentralStation = {...object, name};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    const handlePort = async (value: number) => {
        const obj: CentralStation = {...object, port: +value};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    useEffect(() => {
        setIsLoading(true);
        fetch(selectedHubId).then((res: CentralStations) => {
            setData(res);
            setIsLoading(false);
            // const filtered = Object.keys(res).filter(item => /^0\d$/.test(item)).map(obj => ({
            //     objectId: obj,
            //     expanded: false
            // })).sort();
            // setList(filtered);
        }).catch(err => console.log('CentralStations', err));
    }, [selectedHubId]);

    if (isLoading) {
        return <Loader/>
    }

    return (<Screen>
        <View>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <ListItemInput keyboardType={'numeric'}
                               maxLength={3}
                               placeholder={''}
                               value={data?.eventCloseTime + ''}
                               onChange={handleEventCloseTime} title={'eventCloseTime'}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <ListItemInput keyboardType={'numeric'}
                               maxLength={3}
                               placeholder={''} value={data?.retryCount + ''}
                               onChange={handleRetryCount} title={'retryCount'}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <ListItemInput keyboardType={'numeric'}
                               maxLength={3}
                               placeholder={''}
                               value={data?.retryInterval ? data?.retryInterval + '' : ''}
                               onChange={handleRetryInterval} title={'retryInterval'}/>
            </ListItem>
            <DividerGradient/>

        </View>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <SwitchRow labelText={'enabled'} showExclamation={false}
                       isEnabled={object?.enabled === 1}
                       onValueChange={value => handleEnabled(+value)}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <ListItemInput placeholder={'account'}
                           value={object?.account}
                           onChange={value => handleAccount(value)} title={'account'}/>
        </ListItem>
        <DividerGradient/>

        {/*<ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>*/}
        {/*    <ListItemInput keyboardType={'numeric'}*/}
        {/*                   placeholder={'dialNumber'}*/}
        {/*                   value={object?.dialNumber}*/}
        {/*                   onChange={value => handleDialNumber(value)}*/}
        {/*                   title={'dialNumber'}/>*/}
        {/*</ListItem>*/}
        {/*<DividerGradient/>*/}

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <SwitchRow labelText={'encryptedAES'} showExclamation={false}
                       isEnabled={object?.encryptedAES === 1}
                       onValueChange={value => handleEncryptedAES(+value)}/>
        </ListItem>
        <DividerGradient/>
        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <SwitchRow labelText={'incTimeStamp'} showExclamation={false}
                       isEnabled={object?.incTimeStamp === 1}
                       onValueChange={value => handleIncTimeStamp(+value)}/>
        </ListItem>
        <DividerGradient/>
        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <ListItemInput placeholder={'ipAddr'} value={object?.ipAddr}
                           onChange={(value) => handleIpAddr(value)}
                           title={'address'}/>
        </ListItem>
        <DividerGradient/>
        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <ListItemInput placeholder={'nameLow'} value={object?.name ? object?.name + '' : ''}
                           onChange={value => handleName(value)}
                           title={'nameLow'}/>
        </ListItem>
        <DividerGradient/>
        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <ListItemInput keyboardType={'numeric'} placeholder={'port'} value={object?.port ? object?.port + '' : ''}
                           onChange={value => handlePort(value)}
                           title={'port'}/>
        </ListItem>
        <DividerGradient/>
        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <ListItemInput placeholder={'****'} isPassword={true} keyboardType={'numeric'}
                           value={object?.pswAES}
                           onChange={(value => handlePsw(value))} title={'pswAES'}/>
        </ListItem>
        <DividerGradient/>
    </Screen>)
}
