import {readFirebase, updateFirebase} from "../../services/api.service.ts";
import {useStore} from "../../store/app.store.ts";
import {Contact} from "../../types/contact.ts";
import React, {useEffect, useState} from "react";
import {Loader} from "../../components/Loader.tsx";
import {Screen} from "../../components/Screen/Screen.tsx";
import {ListItem} from "@rneui/base";
import {$listItem} from "../../shared/styles.ts";
import {spacing} from "../../theme";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";

export const ContactsScreen = () => {

    const objectId = '001';
    const fetch = async (hubId: string) => readFirebase(`devices/${hubId}/desired/configs/contacts/${objectId}`);

    const updateData = (hubId: string, data: any) => updateFirebase(`devices/${hubId}/desired/configs/contacts`, data);
    const updateObject = (hubId: string, objectId: string, obj: Contact) => updateFirebase(`devices/${hubId}/desired/configs/contacts/${objectId}`, obj);

    const {selectedHubId, setIsLoading, isLoading} = useStore();

    const [contacts, setContacts] = useState<Contact[]>();
    const [contact, setContact] = useState<Contact>();
    // Central Station

    const handleCallOut = async (callOut) => {
        const obj: Contact = {...contact, callOut};
        contacts[objectId] = obj;
        setContact(obj);
        setContacts(contacts)
        await updateObject(selectedHubId, objectId, obj);
    }

    const handleSmsOut = async (smsOut) => {
        const obj: Contact = {...contact, smsOut};
        contacts[objectId] = obj;
        setContact(obj);
        setContacts(contacts)
        await updateObject(selectedHubId, objectId, obj);
    }

    const handleName = async (name: string) => {
        const obj = {...contacts[objectId], name};
        setContact(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    const handleTelCall = async (telCall: string) => {
        const obj = {...contacts[objectId], telCall};
        setContact(obj);
        await updateObject(selectedHubId, objectId, obj);
    }

    const handleSMS = async (telSMS: string) => {
        const obj = {...contacts[objectId], telSMS};
        setContact(obj);
        await updateObject(selectedHubId, objectId, obj);
    }


    useEffect(() => {
        setIsLoading(true);
        fetch(selectedHubId).then((res: Contact[]) => {
            setContacts(res);
            setContact(res[objectId]);
            setIsLoading(false);
        }).catch(err => console.log('Contact[]', err));
    }, [selectedHubId]);

    if (isLoading) {
        return <Loader/>
    }

    return (<Screen>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <SwitchRow labelText={'callOut'} showExclamation={false}
                       isEnabled={contact?.callOut === 1}
                       onValueChange={value => handleCallOut(+value)}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <ListItemInput placeholder={'contactName'} value={contact?.name ? contact?.name + '' : ''}
                           onChange={value => handleName(value)}
                           title={'contactName'}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <SwitchRow labelText={'smsOut'} showExclamation={false}
                       isEnabled={contact?.smsOut === 1}
                       onValueChange={value => handleSmsOut(+value)}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <ListItemInput placeholder={'phoneToCall'} value={contact?.telCall ? contact?.telCall + '' : ''}
                           onChange={value => handleTelCall(value)}
                           title={'telCall'}/>
        </ListItem>
        <DividerGradient/>

        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
            <ListItemInput placeholder={'phoneToSMS'}
                           value={contact?.telSMS ? contact?.telSMS + '' : ''}
                           onChange={value => handleSMS(value)}
                           title={'telSMS'}/>
        </ListItem>
        <DividerGradient/>

    </Screen>)
}
