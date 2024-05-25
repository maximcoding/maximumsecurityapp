import React, {useEffect, useState} from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {$listItem, $screenPadding} from "../shared/styles";
import {palette, spacing} from "../theme";
import {DeviceStatus} from "../types/device";
import {Zone} from "../types/zone";
import {IconName, ImagePng} from "../assets";
import {IconSvg} from "./IconSvg";
import {responsiveSize} from "../utils/responsive";
import {ListItemTitle} from "./ListItem/ListItemTitle";
import {ListItem} from "@rneui/base";
import {navigate} from "../navigators";
import {SCREENS} from "../screens";
import {DividerGradient} from "./DividerGradient";
import {ListItemSubtitle} from "./ListItem/ListItemSubTitle";
import {ChevronIcon, ChevronIconDir} from "./Header/ChevronIcon";
import {SystemParamPartition} from "../types/systemParams";
import {getDetectorImage, ID} from "../utils/detector-utils";
import {Divider} from "./Divider";

export interface DeviceItemProps {
    reportedZones: any;
    item: any;
    status?: DeviceStatus,
    onPress: (event: any) => any;
}

export interface IZoneWithPartitions {
    zone: Zone;
    partitions: SystemParamPartition[];
}


export const DeviceItem = ({item, reportedZones}: DeviceItemProps) => {

    const [zoneId, setZoneId] = useState(ID(item.zone.id));
    const [battery, setBattery] = useState<number>(null);
    const [signal, setSignal] = useState<number>(null);
    const handleZoneFeatures = (zoneId: string) => {
        navigate(SCREENS.ZoneFeatures, {zoneId});
    }

    const detectorImage = getDetectorImage(item.zone);
    const partitionNames = item?.partitions?.map(p => p.name).join(',');

    const renderBattery = () => {
        if (battery >= 3950 && battery <= 4300) {
            return <IconSvg name={IconName.Battery100}/>;
        } else if (battery >= 3650 && battery < 3950) {
            return <IconSvg name={IconName.Battery50}/>;
        } else if (battery >= 3000 && battery < 3650) {
            return <IconSvg name={IconName.Battery20}/>;
        } else {
            return <IconSvg name={IconName.Battery0}/>;
        }
    }

    const renderSignal = () => {
        if (signal >= -100 && signal <= -80) {
            return <IconSvg name={IconName.Signal100}/>;
        } else if (signal > -80 && signal <= -60) {
            return <IconSvg name={IconName.Signal50}/>;
        } else if (signal > -60 && signal <= -25) {
            return <IconSvg name={IconName.Signal20}/>;
        } else {
            return <IconSvg name={IconName.Signal0}/>;
        }
    }

    useEffect(() => {
        if (reportedZones) {
            const report = reportedZones[zoneId];
            if (report) {
                setBattery(report?.bat);
                setSignal(report?.rssi);
            }
        }
    }, [reportedZones, zoneId]);

    return (<>
        <TouchableOpacity onPress={() => handleZoneFeatures(item?.zone?.id)}>
            <ListItem containerStyle={[$listItem]}>
                <Image source={detectorImage || ImagePng.HubBlack} style={styles.image}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={item?.zone?.name}/></ListItem.Title>
                    {!!partitionNames &&
                        <ListItem.Subtitle><ListItemSubtitle title={partitionNames}/></ListItem.Subtitle>}
                    <View style={styles.icons}>
                        <View style={styles.battery}>
                            {renderBattery()}
                        </View>
                        <View>
                            {renderSignal()}
                        </View>
                    </View>
                </ListItem.Content>
                <ChevronIcon direction={ChevronIconDir.right} size={24} disabled={true}/>
            </ListItem>
        </TouchableOpacity>
        <View style={[$screenPadding]}><Divider/></View>
    </>);
};

export default DeviceItem;

const styles = StyleSheet.create({
    image: {
        height: responsiveSize(30),
        width: responsiveSize(25),
    },
    battery: {
        paddingTop: spacing.xxs,
        paddingRight: spacing.xs
    },
    icons: {
        flexDirection: 'row',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
    },
    container: {}
});
