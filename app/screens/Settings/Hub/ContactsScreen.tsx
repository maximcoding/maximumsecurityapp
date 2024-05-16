import {readFirebase, updateFirebase} from "../../../services/api.service";
import {useStore} from "../../../store/app.store";
import {Contact} from "../../../types/contact";
import React, {useEffect, useState} from "react";
import {Loader} from "../../../components/Loader";
import {Screen} from "../../../components/Screen/Screen";
import {ListItem} from "@rneui/base";
import {$listItem} from "../../../shared/styles";
import {spacing} from "../../../theme";
import {ListItemInput} from "../../../components/ListItem/ListItemInput";
import {DividerGradient} from "../../../components/DividerGradient";
import {SwitchRow} from "../../Hubs/ZoneFeatures/components/shared/SwitchRow";

export const ContactsScreen = () => {

    const objectId = '001';
    const fetch = async (hubId: string) => readFirebase(`devices/${hubId}/desired/configs/contacts/${objectId}`);

    const updateData = (hubId: string, data: any) => updateFirebase(`devices/${hubId}/desired/configs/contacts`, data);

    const updateObject = (hubId: string, objectId: string, obj: Contact) => updateFirebase(`devices/${hubId}/desired/configs/contacts/${objectId}`, obj);

    const {selectedHubId, setIsLoading, isLoading} = useStore();

    const [data, setData] = useState<Contact>();

    const [object, setObject] = useState<Contact>();
    // Central Station

    const handleCallOut = async (callOut: number) => {
        const obj = {...data[objectId], callOut};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    const handleName = async (name: string) => {
        const obj = {...data[objectId], name};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }
    const handleSmsOut = async (smsOut: number) => {
        const obj = {...data[objectId], smsOut};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    const handleTelCall = async (telCall: string) => {
        const obj = {...data[objectId], telCall};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    const handleSMS = async (telSMS: string) => {
        const obj = {...data[objectId], telSMS};
        setObject(obj);
        await updateObject(selectedHubId, objectId, obj);
    }


    useEffect(() => {
        setIsLoading(true);
        fetch(selectedHubId).then((res: Contact) => {
            setData(res);
            setObject(res);
            setIsLoading(false);
        });
    }, [selectedHubId]);

    if (isLoading) {
        return <Loader/>
    }

    return (<Screen>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <SwitchRow labelText={'callOut'} showExclamation={false}
                       isEnabled={object?.callOut === 1}
                       onValueChange={value => handleCallOut(+value)}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <ListItemInput placeholder={'contactName'} value={object?.name ? object?.name + '' : ''}
                           onChange={value => handleName(value)}
                           title={'contactName'}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <SwitchRow labelText={'smsOut'} showExclamation={false}
                       isEnabled={object?.smsOut === 1}
                       onValueChange={value => handleSmsOut(+value)}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <ListItemInput placeholder={'phoneToCall'} value={object?.telCall ? object?.telCall + '' : ''}
                           onChange={value => handleTelCall(value)}
                           title={'telCall'}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <ListItemInput placeholder={'phoneToSMS'} value={object?.telSMS ? object?.telSMS + '' : ''}
                           onChange={value => handleSMS(value)}
                           title={'telSMS'}/>
        </ListItem>
        <DividerGradient/>

    </Screen>)
}