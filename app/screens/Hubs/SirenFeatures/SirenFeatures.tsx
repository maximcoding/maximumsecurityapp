import {$transparentButtonStyle, Button, ScreenX} from "../../../components";
import {Alert, StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native";
import {
    $borderRadius,
    $flex1,
    $listItem, $row,
    $screenPadding,
    $screenWithPadding,
    $textSemiBold,
    $textSmall, $textSmallGray, $textSmallWhite,
    $textWhite
} from "../../../shared/styles";
import {RouteProp} from "@react-navigation/native";
import {goBack, HubStackScreenList} from "../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {HomeStackParamList} from "../../../navigators/Home/HomeStack";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {palette, spacing, typography} from "../../../theme";
import {useStore} from "../../../store/app.store";
import {CameraImage} from "../../../components/CameraImage";
import {responsiveSize} from "../../../utils/responsive";
import {useApiService} from "../../../services/api.service";
import {ImageSvg} from "../../../assets";
import {ListItem} from "@rneui/base";

import {ScrollView} from 'react-native-gesture-handler';
import {DividerGradient} from "../../../components/DividerGradient.tsx";
import {ConfirmRemoveModal} from "../../../components/Modal/ConfirmRemoveModal.tsx";
import {useUserAcl} from "../../../hooks/useUserAcl.tsx";
import {SirenWireless} from "../../../types/sirens.ts";
import {BooleanType} from "../../../types/device.ts";
import {TextLabelBold} from "../ZoneFeatures/components/shared/TextLabel.tsx";
import {SwitchRow} from "../ZoneFeatures/components/shared/SwitchRow.tsx";
import {$featuresScreenInput, $zoneFeaturesRow} from "../ZoneFeatures/components/shared/styles.tsx";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle.tsx";
import {DetectorFeatureType, DetectorParamIndex} from "../ZoneFeatures/detector.features.ts";

export interface SirenFeaturesPropsParams {
    sirenID: string;
}

interface SirenFeaturesPropsRoute extends RouteProp<HomeStackParamList, any> {
    params: SirenFeaturesPropsParams | any
}

export interface SirenFeaturesProps {
    navigation: NativeStackNavigationProp<HubStackScreenList, any>,
    route: SirenFeaturesPropsRoute;
}


export const SirenFeatures = ({navigation, route}: SirenFeaturesProps) => {
    const {t} = useTranslation();
    const {role} = useUserAcl()
    const {sirenID} = route.params;
    const {selectedHubId, sirens, setIsLoading, loadSirens, updateSiren} = useStore();
    const {removeSiren} = useApiService();
    const [isModalVisible, setModalVisible] = useState(false);
    const [downloadUrl, setDownloadUrl] = useState('');
    const [selectedSiren, setSelectedSiren] = useState(null);
    const onRemoveDevice = async () => {
        setModalVisible(true);
    }

    const confirmRemove = async () => {
        try {
            await removeSiren(selectedHubId, selectedSiren);
            await loadSirens();
            setModalVisible(false);
            goBack();
        } catch (err) {
            Alert.alert("Could not remove siren from device", err?.message);
        }
    };
    const hideConfirmModal = () => setModalVisible(false);
    const convertParamsToDecimals = (params: string) => params?.split(',')?.map((value => parseInt(value, 16)));
    const convertParamsToHex = (params: number[]) => params?.map(value => value.toString(16)?.toUpperCase()).join(',').toString();
    const updateZoneEnable = (value) => updateSirenFeature({enabled: Number(value) as BooleanType});
    const updateDelay = async (value) => updateSirenFeature({delay: Number(value)});
    const updateDuration = async (value) => updateSirenFeature({duration: Number(value)});

    const updateSound = async (value) => updateSirenFeature({sound: Number(value)});

    const updateSirenFeature = async (part: Partial<SirenWireless>) => {
        const siren = {...selectedSiren, ...part};
        setSelectedSiren(siren);
        updateSiren(selectedHubId, siren);
    }

    useEffect(() => {
        if (!selectedHubId || !sirenID) {
            return;
        }
        setIsLoading(false);
        setDownloadUrl(`images/devices/${selectedHubId}/${sirenID}`);
    }, [selectedHubId]);

    useEffect(() => {
        if (sirens && sirenID && !selectedSiren) {
            setSelectedSiren(sirens?.find(siren => siren.sirenID === sirenID));
        }
    }, [sirens, sirenID]);

    return (<ScrollView>
            <ConfirmRemoveModal
                title={'sirenRemoval'}
                isVisible={isModalVisible}
                removeText={`${sirenID}?`}
                onDismiss={hideConfirmModal}
                onConfirm={confirmRemove}
            />
            <View>
                <CameraImage style={styles.imageStyle}
                             placeholderStyle={styles.placeholderStyle}
                             showCamera={true}
                             downloadUrl={downloadUrl}/>

                <View style={styles.sirenID}>
                    <TextLabelBold text={sirenID}/>
                    <View style={styles.imageContainer}><ImageSvg.Tag/></View>
                </View>
            </View>

            <ScreenX preset={'scroll'} contentContainerStyle={styles.container} safeAreaEdges={["top", "bottom"]}>
                <ListItem containerStyle={styles.listItem}>
                    <SwitchRow labelText={'enabled'}
                               isEnabled={!!selectedSiren?.enabled}
                               onValueChange={updateZoneEnable}/>
                </ListItem>
                <DividerGradient/>
                <ListItem containerStyle={styles.delayListItem}>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'delayInSecs'}/></ListItem.Title>
                    </ListItem.Content>
                    <TextInput
                        value={selectedSiren?.delay ? selectedSiren.delay + '' : null}
                        style={styles.delayInputField}
                        placeholder={'0'}
                        placeholderTextColor={palette.gray0}
                        keyboardType={'numeric'}
                        maxLength={3}
                        onChangeText={updateDelay}/>
                </ListItem>
                <DividerGradient/>
                <ListItem containerStyle={styles.delayListItem}>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'durationInSecs'}/></ListItem.Title>
                    </ListItem.Content>
                    <TextInput
                        value={selectedSiren?.duration ? selectedSiren.duration + '' : null}
                        style={styles.delayInputField}
                        placeholder={'0'}
                        placeholderTextColor={palette.gray0}
                        keyboardType={'numeric'}
                        maxLength={3}
                        onChangeText={updateDuration}/>
                </ListItem>
                <DividerGradient/>
                <ListItem containerStyle={{...styles.listItem, ...$row}}>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle
                            title={'sound'}/></ListItem.Title>
                    </ListItem.Content>
                    {[1, 2].map((item) => (
                        <TouchableOpacity key={item}
                                          onPress={() => updateSound(item)}
                                          style={selectedSiren?.sound == item ? styles.selectedButton : styles.defaultButton}>
                            <Text
                                style={selectedSiren?.sound === item ? $textSmallWhite : $textSmallGray}>{item === 1 ? '1' : '2'}</Text>
                        </TouchableOpacity>
                    ))}
                </ListItem>
                <DividerGradient/>
                <View style={styles.removeDevice}>
                    <View style={$screenPadding}>
                        <Button style={$transparentButtonStyle}
                                textStyle={$textWhite}
                                title={'removeSiren'}
                                onPress={onRemoveDevice}/>
                    </View>
                </View>
            </ScreenX>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        ...$screenWithPadding,
        ...$flex1,
    },
    removeDevice: {paddingVertical: spacing.xxxl},
    imageStyle: {
        width: responsiveSize(185),
        height: responsiveSize(110),
        borderRadius: 0,
    },
    imageContainer: {
        paddingHorizontal: spacing.xs
    },
    sirenID: {
        ...$zoneFeaturesRow,
        position: 'absolute',
        bottom: 0,
        left: 20
    },
    placeholderStyle: {
        borderRadius: 0,
        width: responsiveSize(185),
        height: responsiveSize(110),
    },
    selectPicker: {
        ...$textSmall,
        color: palette.white,
    },
    picker: {
        paddingHorizontal: 0,
        marginHorizontal: 0,
        marginVertical: 0,
        paddingVertical: 0,
        maxHeight: 54,
        width: 280,
        backgroundColor: palette.black,
        borderRadius: $borderRadius
    },
    pickerItem: {
        ...$textSmall,
        color: palette.gray3,
    },
    listItemFirst: {
        ...$listItem,
        paddingHorizontal: 0,
        paddingVertical: spacing.xs
    },
    advancedSettingsSection: {
        ...$listItem,
        paddingHorizontal: 0
    },
    advancedSettingsTitle: {...$textSemiBold, fontSize: typography.fontSize.normal},
    listItem: {
        ...$listItem,
        paddingHorizontal: 0,
        paddingVertical: spacing.xs
    },
    deviceParameter: {...$listItem, padding: 0, paddingVertical: spacing.xxxs},
    exclamation: {
        paddingHorizontal: spacing.xxl,
        top: 3
    },
    resetButton: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.xxs
    },
    delayListItem: {
        ...$listItem,
        padding: 0,
        paddingVertical: spacing.md
    },
    delayInputField: {...$featuresScreenInput, width: 90},
    defaultButton: {
        width: 60,
        paddingHorizontal: spacing.xs,
        marginHorizontal: spacing.xxxs,
        color: palette.white,
        borderRadius: 2,
        borderWidth: 1,
        alignContent: 'center',
        justifyContent: 'center',
        alignItems: "center",
        backgroundColor: palette.blackLight,
        borderColor: palette.gray4
    },
    selectedButton: {
        width: 60,
        paddingHorizontal: spacing.xs,
        marginHorizontal: spacing.xxxs,
        color: palette.white,
        borderRadius: 2,
        borderWidth: 1,
        alignContent: 'center',
        justifyContent: 'center',
        alignItems: "center",
        backgroundColor: palette.green2,
        borderColor: palette.gray4
    },
})


