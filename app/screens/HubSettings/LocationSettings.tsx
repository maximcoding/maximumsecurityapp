import {ListItem} from "@rneui/base";
import {
    $accordionListItemIcon, $columnCenter,
    $listItem, $screenPadding, $screenWithPadding, $textSemiBold, $textWhite,
} from "../../shared/styles.ts";
import {Button, IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import React, {useEffect, useState} from "react";
import {HUB_SETTINGS_NAVIGATIONS} from "./HubSettingsScreen.tsx";
import {palette, spacing} from "../../theme";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import {useStore} from "../../store/app.store.ts";
import {readFirebase, updateFirebase} from "../../services/api.service.ts";
import debounce from "../../utils/debounce.ts";
import GetLocation from 'react-native-get-location'
import {Alert, View} from "react-native";
import {useTranslation} from "react-i18next";
import {transparent} from "react-native-paper/lib/typescript/styles/themes/v2/colors";

export const LocationSettings = () => {
    const {selectedHubId, setIsLoading} = useStore();
    const [expanded, setExpanded] = useState(false);
    const {t} = useTranslation();
    const [lat, setLat] = useState('');
    const [lon, setLon] = useState('');

    const onLatChange = async (value) => {
        setLat(value);
        updateLocation({lat, lon});
    }
    const onLonChange = async (value) => {
        setLon(value);
        updateLocation({lat, lon})
    }

    const handleExpand = () => {
        setExpanded(!expanded);
    }

    const getLocation = async (hubId: string) => readFirebase(`devices/${hubId}/desired/configs/location`);
    const updateLocation = async (obj) => {
        setIsLoading(true);
        const call = async () => {
            await updateFirebase(`devices/${selectedHubId}/desired/configs/location`, obj);
        }
        debounce(call(), 1000);
        setIsLoading(false);
    }

    const saveLocation = () => {
        if (lat && lon) {
            Alert.alert(t('locationAlreadySet'));
            return;
        }
        GetLocation.getCurrentPosition({enableHighAccuracy: true, timeout: 60000})
            .then(location => {
                const {latitude, longitude} = location;
                setLat(String(latitude));
                setLon(String(longitude));
                updateLocation({lat: latitude, lon: longitude});

            })
            .catch(error => {
                const {code, message} = error;
                console.warn('getCurrentPosition', code, message);
            });
    }

    useEffect(() => {
        setIsLoading(true);
        getLocation(selectedHubId).then(res => {
            if (res) {
                const {lat, lon} = res;
                if (lat && lon) {
                    setLat(String(lat));
                    setLon(String(lon));
                }
            }
            setIsLoading(false);
        }).catch(err => console.log('getLocation', err));
    }, [selectedHubId]);

    const iconColor = expanded ? palette.green : palette.gray1;


    return <ListItem.Accordion
        icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
        containerStyle={$listItem}
        content={
            <>
                <IconSvg color={palette.gray1} style={[$accordionListItemIcon]} name={IconName.Location}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.LocationSettings}/></ListItem.Title>
                </ListItem.Content>
            </>
        }
        isExpanded={expanded}
        onPress={handleExpand}>
        <View style={$screenWithPadding}>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <ListItemInput
                    disabled={true}
                    keyboardType={'numeric'}
                    value={lat} onChange={() => {
                }} title={'latitude'}/>
            </ListItem>
            <DividerGradient/>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <ListItemInput
                    disabled={true}
                    keyboardType={'numeric'}
                    value={lon}
                    onChange={() => {
                    }} title={'longitude'}/>
            </ListItem>
            <DividerGradient/>
            <View style={[{
                paddingVertical: spacing.md,
                paddingBottom: spacing.xxl
            }]}>
                <Button
                    disabled={!!(lat && lon)}
                    onPress={saveLocation} title={'setLocation'}/>
            </View>
        </View>
    </ListItem.Accordion>
}
