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
import {useMMKVString} from "react-native-mmkv";
import {contactsKey} from "../../mmkv.storage.ts";

export const ContactsScreen = () => {
    const objectId = '001';
    const {selectedHubId, setIsLoading, isLoading} = useStore();

    const [contacts, setContacts] = useState<Contact[]>();
    const [contact, setContact] = useState<Contact>();
    const [contactsCache, setContactsCache] = useMMKVString('contactsKey');
    const fetchContacts = async (hubId: string) => {
        const contactsCacheParsed = JSON.parse(contactsCache);
        if (contactsCacheParsed[hubId]) {
            setContacts(contactsCacheParsed[hubId]);
            setContact(contactsCacheParsed[hubId][objectId]);
            setIsLoading(false);
        } else {
            try {
                const contactsData = await readFirebase(`devices/${hubId}/desired/configs/contacts/${objectId}`);
                setContactsCache(JSON.stringify({...contactsCacheParsed, [hubId]: contactsData}));
                setContacts(contactsData);
                setContact(contactsData[objectId]);
                setIsLoading(false);
            } catch (error) {
                console.error('Error fetching contacts:', error);
                setIsLoading(false);
            }
        }
    };

    useEffect(() => {
        fetchContacts(selectedHubId);
    }, [selectedHubId]);


    const updateContact = async (hubId: string, updatedContact: Contact) => {
        try {
            const updatedContacts = {...contacts, [objectId]: updatedContact};
            setContacts(updatedContacts);
            setContact(updatedContact);
            console.log('updatedContact', updatedContact);
            await updateFirebase(`devices/${hubId}/desired/configs/contacts/${objectId}`, updatedContact);
        } catch (error) {
            console.error('Error updating contact:', error);
        }
    };

    const handleUpdate = async (field: keyof Contact, value: any) => {
        try {
            const updatedContact = {...contact, [field]: value};
            await updateContact(selectedHubId, updatedContact);
        } catch (error) {
            console.error(`Error updating ${field}:`, error);
        }
    };

    return (
        <Screen>
            {isLoading && <Loader/>}
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <SwitchRow
                    labelText={'callOut'}
                    showExclamation={false}
                    isEnabled={contact?.callOut === 1}
                    onValueChange={(value) => handleUpdate('callOut', +value)}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <ListItemInput
                    placeholder={'contactName'}
                    value={contact?.name || ''}
                    onChange={(value) => handleUpdate('name', value)}
                    title={'contactName'}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <SwitchRow
                    labelText={'smsOut'}
                    showExclamation={false}
                    isEnabled={contact?.smsOut === 1}
                    onValueChange={(value) => handleUpdate('smsOut', +value)}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <ListItemInput
                    placeholder={'phoneToCall'}
                    value={contact?.telCall || ''}
                    onChange={(value) => handleUpdate('telCall', value)}
                    title={'telCall'}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <ListItemInput
                    placeholder={'phoneToSMS'}
                    value={contact?.telSMS || ''}
                    onChange={(value) => handleUpdate('telSMS', value)}
                    title={'telSMS'}
                />
            </ListItem>
            <DividerGradient/>
        </Screen>
    );
};
