import {ListItem} from "@rneui/base";
import {
    $accordionListItemIcon,
    $listItem,
} from "../../../shared/styles";
import {IconSvg} from "../../../components";
import {IconName} from "../../../assets";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {DividerGradient} from "../../../components/DividerGradient";
import React, {useEffect, useState} from "react";
import {HUB_SETTINGS_NAVIGATIONS} from "./Settings";
import {palette, spacing} from "../../../theme";
import {ChevronIcon, ChevronIconDir} from "../../../components/Header/ChevronIcon";
import {IconSize} from "../../../theme/sizing";
import {ListItemInput} from "../../../components/ListItem/ListItemInput";
import {ListItemSubtitle} from "../../../components/ListItem/ListItemSubTitle";
import {useStore} from "../../../store/app.store";
import {readFirebase, updateFirebase} from "../../../services/api.service";
import debounce from "../../../utils/debounce";

export const LocationSettings = () => {
    const {selectedHubId, setIsLoading} = useStore();
    const [expanded, setExpanded] = useState(false);

    const [lat, setLat] = useState(null);
    const [lon, setLon] = useState(null);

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
            const parsedLat = parseFloat(obj.lat);
            const parsedLon = parseFloat(obj.lon);
            const lat = isNaN(parsedLat) ? 0 : parsedLat;
            const lon = isNaN(parsedLon) ? 0 : parsedLon;
            await updateFirebase(`devices/${selectedHubId}/desired/configs/location`, {lat, lon});
        }
        debounce(call(), 1000);
        setIsLoading(false);
    }

    useEffect(() => {
        setIsLoading(true);
        getLocation(selectedHubId).then(res => {
            const {lat, lon} = res;
            if (lat && lon) {
                setLat(String(lat));
                setLon(String(lon));
            }
            setIsLoading(false);
        });
    }, [selectedHubId]);

    const iconColor = expanded ? palette.green : palette.gray1;

    return <ListItem.Accordion
        icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
        containerStyle={$listItem}
        content={
            <>
                <IconSvg color={iconColor} style={[$accordionListItemIcon]} name={IconName.Location}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.LocationSettings}/></ListItem.Title>
                    {!expanded && <ListItem.Subtitle><ListItemSubtitle title={lat + ' , ' + lon}/></ListItem.Subtitle>}
                </ListItem.Content>
            </>
        }
        isExpanded={expanded}
        onPress={handleExpand}>
        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput
                keyboardType={'numeric'}
                value={lat} onChange={onLatChange} title={'latitude'}/>
        </ListItem>
        <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]} bottomDivider={true} topDivider={false}>
            <ListItemInput
                keyboardType={'numeric'}
                value={lon}
                onChange={onLonChange} title={'longitude'}/>
        </ListItem>
    </ListItem.Accordion>
}