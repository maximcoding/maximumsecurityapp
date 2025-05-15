import {
    View,
    useWindowDimensions,
    TextStyle,
    Text,
    TouchableOpacity,
    ViewStyle
} from "react-native";
import DismissableFlatList from "../../components/Dismissable/DismissableFlatList";
import React, {useCallback, useEffect, useMemo, useState} from "react";
import {ScreenModal} from "../../components/Screen/ScreenModal";
import {IconSvg, TextInput} from "../../components";
import {palette} from "../../theme";
import {spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {useStore} from "../../store/app.store";
import {CameraImage} from "../../components/CameraImage";
import {HubStackScreenList} from "../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {IconName} from "../../assets";
import {IconSize} from "../../theme/sizing";
import {GreenButton} from "../../components/Buttons/GreenButton";
import {useZoneHelper} from "../../hooks/useZoneHelper";
import {IZoneWithPartitions} from "../../components/DeviceItem";
import {Zone} from "../../types/zone";
import {RedButton} from "../../components/Buttons/RedButton";
import {Loader} from "../../components/Loader";
import {ConfirmModal} from "../../components/Modal/ConfirmModal";
import debounce from "../../utils/debounce";
import {ListItemValue} from "../../components/ListItem/ListItemValue.tsx";
import {
    $flex1,
    $rowCenter,
    $screenPadding, $textSemiBold,
    $textSmall,
    $textSmallGray,
    $textSmallWhite,
    $textWhite
} from "../../shared/styles.ts";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {ID} from "../../utils/detector-utils.ts";

interface PartitionModalRoute {
    params: any
}

interface PartitionLinkModalProps {
    navigation: NativeStackNavigationProp<HubStackScreenList, any>,
    route: PartitionModalRoute;
}

export const PartitionLinkModal = (props: PartitionLinkModalProps) => {
    const params = props.route.params;
    const {t} = useTranslation();
    const {height} = useWindowDimensions();
    const {zonesWithPartitions} = useZoneHelper();

    const [isEditable, setIsEditable] = useState(false);
    const [zoneList, setZoneList] = useState<any>([]);
    const [selectedPartition, setSelectedPartition] = useState<any>([]);
    const [isModalVisible, setModalVisible] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<any>();
    const [isLoading, setIsLoading] = useState(false);
    const {updatePartition, selectedHubId, partitions, loadZones, loadPartitions, zones} = useStore();

    const downloadUrl = (deviceId: string, zone) => `images/devices/${deviceId}/${zone.name}`;

    useEffect(() => {
        if (partitions) {
            const found = partitions.find(p => p.id === params.partitionId);
            setSelectedPartition(found);
        }
        setZoneList(zonesWithPartitions);
    }, [zonesWithPartitions]);

    const zoneHasOnePartition = (partitions) => {
        return partitions?.length === 1;
    }

    const zonePartitionsNames = useCallback((zone: Zone) => {
        return partitions?.filter(p => !!p.zones)?.map(p => {
            if (p.zones.includes(zone.id.toString())) {
                return p.name;
            }
        }).filter(el => !!el).join(', ');
    }, [partitions]);

    const hideModal = () => setModalVisible(false);

    const confirmRemove = async () => {
        removeItem();
        hideModal();
    };

    const removeItem = () => {
        if (selectedPartition.zones.includes(itemToRemove.id)) {
            let zones = selectedPartition.zones.split(',');
            zones = zones.filter(zoneId => zoneId !== ID(itemToRemove.id)).join(',');
            const obj = {...selectedPartition, zones};
            updatePartition(obj);
            setSelectedPartition(obj);
        }
    };

    const handleRemove = (zone: Zone) => {
        setItemToRemove(zone);
        setModalVisible(true);
    };

    const isLinked = useCallback((zone: Zone) => selectedPartition?.zones?.includes(zone.id), [selectedPartition]);

    const opacityForLinked: Function = useCallback((zone: Zone) => {
        return {opacity: isLinked(zone) ? 0.9 : 0.2};
    }, [selectedPartition, partitions]);

    const handleLink = useCallback((zone: Zone) => {
        selectedPartition?.zones?.split(',')?.push(zone.id);
        let zones = selectedPartition?.zones?.length ? selectedPartition?.zones?.split(',') : [];
        zones.push(ID(+zone.id));
        zones = zones.join(',');
        const obj = {...selectedPartition, zones};
        updatePartition(obj);
        setSelectedPartition(obj);
    }, [selectedPartition, zones, partitions]);

    const togglePencilClick = useCallback(() => {
        setIsEditable(!isEditable);
    }, [isEditable]);

    const handleInputChange = (name: string) => {
        const partition = {...selectedPartition, name};
        setSelectedPartition(partition);
        debounce(updatePartition(partition), 1000);
    };

    const $styles = useMemo(() => ({
        partitionInput: {
            ...$flex1,
            ...$textSemiBold,
            ...$textSmallWhite,
            borderBottomWidth: isEditable ? 1 : 0,
            ...$screenPadding,
        } as TextStyle,
        flexEnd: {justifyContent: 'flex-end'} as ViewStyle,
        containerDivider: [$rowCenter, {paddingVertical: spacing.md}],
        inputWithPencil: [$rowCenter],
        item: [$flex1, $screenPadding],
        imageContainer: {
            top: 4,
            paddingRight: spacing.md,
        } as ViewStyle,
        content: {
            flexDirection: 'row',
            ...$flex1,
        } as ViewStyle,
        contentText: {
            paddingRight: spacing.md,
            ...$flex1,
        } as ViewStyle,
        removeItemStyle: {
            ...$textSmall,
            fontWeight: 'bold',
        } as TextStyle,
        areYouSureTextStyle: {
            ...$textSmall,
            flex: 1,
            lineHeight: 20,
            justifyContent: 'center',
            padding: spacing.md,
            fontWeight: '500',
        } as TextStyle,
        pencilEditable: {
            width: 40,
            height: 40,
            top: 8,
            alignItems: 'center',
            justifyContent: 'center',
        } as TextStyle,
    }), [isEditable]);

    const dynamicOpacity = (zone) => [$styles.contentText, opacityForLinked(zone)];
    const renderItem = ({item}) => {
        const obj = item as IZoneWithPartitions;
        if (!obj) {
            return <></>
        }
        return (
            <View style={$styles.item}>
                <View style={$styles.containerDivider}>
                    <View style={$styles.content}>
                        <View style={$styles.imageContainer}>
                            <CameraImage downloadUrl={downloadUrl(selectedHubId, obj.zone)}
                                         style={opacityForLinked(obj.zone)}/>
                        </View>
                        <View style={dynamicOpacity(obj.zone)}>
                            <View style={$flex1}>
                                <ListItemValue value={obj.zone.name} style={{...$textSmallWhite, lineHeight: 20}}/>
                                <Text style={$textSmallGray}>{zonePartitionsNames(obj.zone)}</Text>
                            </View>
                        </View>
                        <View style={$styles.flexEnd}>
                            {isLinked(obj.zone) &&
                                <RedButton disabled={zoneHasOnePartition(obj.partitions)} title={t('remove')}
                                           onPress={() => handleRemove(obj.zone)}/>}
                            {!isLinked(obj.zone) &&
                                <GreenButton title={t('link')} onPress={() => handleLink(obj.zone)}/>}
                        </View>
                    </View>
                </View>
                <DividerGradient/>
            </View>
        );
    };

    return (
        <ScreenModal style={{height}}>
            <ConfirmModal isVisible={isModalVisible} title={'unlinkingZone'} onConfirm={confirmRemove}
                          onDismiss={hideModal}>
                <Text style={$styles.areYouSureTextStyle}>
                    {t('areYouSureYouWantToUnlink')}
                    <Text style={$styles.removeItemStyle}> {itemToRemove?.name}<Text> ? </Text></Text>
                </Text>
            </ConfirmModal>

            <View style={$styles.inputWithPencil}>
                <TextInput editable={isEditable} onChange={handleInputChange} value={selectedPartition?.name}
                           style={$styles.partitionInput}/>
                <TouchableOpacity onPress={togglePencilClick} style={$styles.pencilEditable}>
                    <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
                </TouchableOpacity>
            </View>

            {isLoading && <Loader/>}
            <View style={{flex: 1}}>
                <DismissableFlatList data={zoneList} showsVerticalScrollIndicator={true} renderItem={renderItem}
                                     keyExtractor={(item, index) => index.toString()}/>
            </View>
        </ScreenModal>
    );
};
