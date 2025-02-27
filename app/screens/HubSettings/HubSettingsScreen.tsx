import {ListItem} from "@rneui/base";
import React, {useCallback, useEffect, useState} from "react";
import {LocationSettings} from "./LocationSettings.tsx";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {ScrollView} from 'react-native-gesture-handler';
import {SystemInformation} from "./SystemInformation.tsx";
import {useStore} from "../../store/app.store.ts";
import {palette, spacing} from "../../theme";
import {$accordionListItemIcon, $listItem} from "../../shared/styles.ts";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {navigate} from "../../navigators";
import {IconName} from "../../assets";
import {IconSvg} from "../../components";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {SystemParams} from "../../types/systemParams.ts";
import {Alert, TouchableOpacity, View} from "react-native";
import {ShabbatModeText} from "./ShabbatMode.tsx";
import {HubFactoryResetMode, useApiService} from "../../services/api.service.ts";
import {useTranslation} from "react-i18next";
import {ListItemValue} from "../../components/ListItem/ListItemValue.tsx";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {cacheStorage} from "../../storage.ts";
import {ConfirmRemoveModal} from "../../components/Modal/ConfirmRemoveModal.tsx";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import debounce from "../../utils/debounce.ts";
import {TimersReportDelay} from "../../types/timersReportDelay.ts";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";
import {BooleanType} from "../../types/device.ts";
import {isRTL} from "../../i18n";
import {useUserAcl} from "../../hooks/useUserAcl.tsx";
import {UserRole} from "../../types";
import {NAVIGATIONS, SCREENS} from "../index.ts";

export enum HUB_SETTINGS_NAVIGATIONS {
    Users = 'users',
    SelectRole = 'selectRole',
    PinCode = 'pinCodeScreen',
    SystemInformation = 'systemInformation',
    AdvancedSettings = 'advancedSettings',
    Updates = 'updates',
    LocationSettings = 'locationSettings',
    PartitionSettings = 'partitionSettings',
    NetworkSettings = 'networkSettings',
    Cameras = 'cameras',
    HubPassword = 'hubPassword',
    CentralStations = 'centralStations',
    Contacts = 'contacts',
    AutoArm = 'autoArm',
    ShabbatMode = 'shabbatMode',
    SystemResponses = 'systemResponses',
}


export enum HUB_LOCATION_SETTINGS_NAVIGATIONS {
    HubUpdateSystemLocation = 'hubUpdateSystemLocation',
}

export enum HUB_NETWORK_SETTINGS_NAVIGATIONS {
    HubWifi = 'hubWifi',
    HubLan = 'hubLan',
    HubGSM = 'hubGSM',
}

export const CONFIG_CACHE_KEY = "config_autoArm";


export const HubSettingsScreen = () => {

    const {role} = useUserAcl()
    const {selectedHubId, selectedHubName, logout} = useStore();
    const {t} = useTranslation();
    const [expandedTimers, setExpandedTimers] = useState(false);
    const [expandedSchedulers, setExpandedSchedulers] = useState(false);
    const [shabbatMode, setShabbatMode] = useState<string>();
    const {
        getSysParams,
        factoryResetHub,
        setConfigTimersReportDelay,
        getConfigTimersReportDelay,
        setSchedulers,
        getSchedulers,
    } = useApiService();


    const fetchShabbatConfig = async () => {
        const cacheKey = `${CONFIG_CACHE_KEY}_${selectedHubId}`;
        try {
            const cachedData = await cacheStorage.getString(cacheKey);
            if (cachedData) {
                const sysParams: SystemParams = cachedData;
                setShabbatMode(t(ShabbatModeText[sysParams?.shabbat?.mode]));
            } else {
                const sysParams: SystemParams = await getSysParams(selectedHubId);
                await cacheStorage.set(cacheKey, sysParams);
                setShabbatMode(t(ShabbatModeText[sysParams?.shabbat?.mode]));
            }
        } catch (error) {
            Alert.alert("Error fetching config:", error.message);
        }
    }


    const [modalFactoryResetWithoutZoneVisible, setModalFactoryResetWithoutZoneVisible] = useState(false);
    const [modalFactoryResetVisible, setModalFactoryResetVisible] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<string>();

    const hideModal = useCallback(() => {
        setModalFactoryResetVisible(false);
        setModalFactoryResetWithoutZoneVisible(false);
        setItemToRemove(null);
    }, []);

    const confirmFactoryResetHub = async () => {
        await factoryResetHub(itemToRemove, HubFactoryResetMode.FullReset);
        hideModal();
        navigate(NAVIGATIONS.HomeTabs);
    }

    const confirmFactoryResetHubWithoutZones = async () => {
        await factoryResetHub(itemToRemove, HubFactoryResetMode.ResetWithoutZones);
        hideModal();
        navigate(NAVIGATIONS.HomeTabs);
    }
    const renderConfirmFactoryResetHub = () => {
        if (role !== UserRole.Technician) {
            return <></>;
        }
        return <ConfirmRemoveModal
            title={'hubReset'}
            isVisible={modalFactoryResetVisible}
            removeText={`${selectedHubName || selectedHubId}?`}
            areYouSureText={t('areYouSureYouWantToReset')}
            onDismiss={hideModal}
            onConfirm={confirmFactoryResetHub}
        />
    }

    const renderConfirmFactoryResetHubWithoutZones = () => {
        if (role !== UserRole.Technician) {
            return <></>;
        }
        return <ConfirmRemoveModal
            title={'hubResetWithoutZones'}
            isVisible={modalFactoryResetWithoutZoneVisible}
            removeText={`${selectedHubName || selectedHubId}?`}
            areYouSureText={t('areYouSureYouWantToReset')}
            onDismiss={hideModal}
            onConfirm={confirmFactoryResetHubWithoutZones}
        />
    }

    const factoryResetOnPress = () => {
        setItemToRemove(selectedHubId);
        setModalFactoryResetVisible(true);
    }
    const factoryResetWithoutZonesOnPress = () => {
        setItemToRemove(selectedHubId);
        setModalFactoryResetWithoutZoneVisible(true);
    }

    const [timersReportDelay, setTimersReportDelay] = useState<TimersReportDelay>(null)
    const handleTimersChange = async (key: 'batFail' | 'commFail' | 'vinFail', value: number) => {
        const updatedObj = {...timersReportDelay, [key]: Number(value)};
        setTimersReportDelay(updatedObj);
        const call = async () => await setConfigTimersReportDelay(selectedHubId, updatedObj);
        debounce(call(), 500);
    }

    const [disableTroubleInAutoArm, setDisableTroubleInAutoArm] = useState(false);

    const handleDisableTroubleInAutoArm = async (value: boolean) => {
        await setSchedulers(selectedHubId, Number(value) as BooleanType)
        setDisableTroubleInAutoArm(value);
    }


    useEffect(() => {
        if (selectedHubId) {
            getConfigTimersReportDelay(selectedHubId).then(res => {
                setTimersReportDelay(res);
            });
            getSchedulers(selectedHubId).then(res => setDisableTroubleInAutoArm(res));
            fetchShabbatConfig();
        }
    }, [selectedHubId]);

    return (<ScrollView>
            {renderConfirmFactoryResetHub()}
            {renderConfirmFactoryResetHubWithoutZones()}
            {selectedHubId && <SystemInformation/>}
            {selectedHubId && <DividerGradient/>}
            {selectedHubId && <ListItem
                containerStyle={$listItem}
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.Users)}>
                <IconSvg name={IconName.Users} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.Users}/></ListItem.Title>
                </ListItem.Content>
                <ChevronIcon size={IconSize.Button} direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right}/>
            </ListItem>}
            {selectedHubId && <DividerGradient/>}

            <ListItem onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.AdvancedSettings)}
                      containerStyle={$listItem}>
                <IconSvg name={IconName.AdvancedSettings}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={HUB_SETTINGS_NAVIGATIONS.AdvancedSettings}/></ListItem.Title>
                </ListItem.Content>
                <ChevronIcon size={IconSize.Button} direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right}/>
            </ListItem>

            <DividerGradient/>

            {/*<ListItem*/}
            {/*    disabled={true}*/}
            {/*    style={$disabled}*/}
            {/*    onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.Updates)}*/}
            {/*    containerStyle={$listItem}>*/}
            {/*    <IconSvg name={IconName.Updates} width={30} height={30}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.Updates}/></ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}

            <LocationSettings/>
            <DividerGradient/>

            {/*<ListItem*/}
            {/*    disabled={true}*/}
            {/*    style={$disabled}*/}
            {/*    onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.PartitionSettings)}*/}
            {/*    containerStyle={$listItem}>*/}
            {/*    <IconSvg name={IconName.Partition} width={30} height={30}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title><ListItemTitle*/}
            {/*            title={HUB_SETTINGS_NAVIGATIONS.PartitionSettings}/></ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}

            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.NetworkSettings)}
                containerStyle={$listItem}>
                <IconSvg name={IconName.Network} width={30} height={30}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={HUB_SETTINGS_NAVIGATIONS.NetworkSettings}/></ListItem.Title>
                </ListItem.Content>
                <ChevronIcon size={IconSize.Button} direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right}/>
            </ListItem>
            <DividerGradient/>

            {/*<ListItem*/}
            {/*    disabled={true}*/}
            {/*    style={$disabled}*/}
            {/*    onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.Cameras)}*/}
            {/*    containerStyle={$listItem}>*/}
            {/*    <IconSvg name={IconName.Cameras} width={30} height={30}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.Cameras}/></ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}

            {/*<ListItem*/}
            {/*    disabled={true}*/}
            {/*    style={$disabled}*/}
            {/*    onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.HubPassword)}*/}
            {/*    containerStyle={$listItem}>*/}
            {/*    <IconSvg name={IconName.HubPassword} width={30} height={30}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.HubPassword}/></ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}


            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.CentralStations)}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'compass'} color={palette.white} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle
                        title={HUB_SETTINGS_NAVIGATIONS.CentralStations}/></ListItem.Title>
                </ListItem.Content>
                <ChevronIcon size={IconSize.Button} direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right}/>
            </ListItem>

            <DividerGradient/>

            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.Contacts)}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'call-out'} color={palette.white} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.Contacts}/></ListItem.Title>
                </ListItem.Content>
                <ChevronIcon size={IconSize.Button} direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right}/>
            </ListItem>
            <DividerGradient/>


            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.AutoArm)}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'shield'} color={palette.white} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.AutoArm}/></ListItem.Title>
                </ListItem.Content>
                <ChevronIcon size={IconSize.Button} direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right}/>
            </ListItem>

            <DividerGradient/>

            <ListItem.Accordion
                icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
                containerStyle={$listItem}
                content={<>
                    <View style={$accordionListItemIcon}>
                        <SimpleLineIcon name={'clock'} color={palette.white} size={IconSize.ListItem}/>
                    </View>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'timers'}/></ListItem.Title>
                    </ListItem.Content>
                </>}
                isExpanded={expandedTimers}
                onPress={() => setExpandedTimers(!expandedTimers)}>
                <DividerGradient/>

                <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                    <ListItemInput
                        keyboardType={'numeric'}
                        maxLength={3}
                        placeholder={t('enterSeconds')}
                        value={timersReportDelay?.batFail + ''}
                        onChange={(value) => handleTimersChange('batFail', value)}
                        title={'batFail'}
                    />
                </ListItem>
                <DividerGradient/>
                <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                    <ListItemInput
                        keyboardType={'numeric'}
                        maxLength={3}
                        placeholder={t('enterSeconds')}
                        value={timersReportDelay?.commFail + ''}
                        onChange={(value) => handleTimersChange('commFail', value)}
                        title={'commFail'}
                    />
                </ListItem>
                <DividerGradient/>

                <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                    <ListItemInput
                        keyboardType={'numeric'}
                        maxLength={3}
                        placeholder={t('enterSeconds')}
                        value={timersReportDelay?.vinFail + ''}
                        onChange={(value) => handleTimersChange('vinFail', value)}
                        title={'vinFail'}
                    />
                </ListItem>
                <DividerGradient/>

            </ListItem.Accordion>

            <DividerGradient/>
            <ListItem.Accordion
                icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
                containerStyle={$listItem}
                content={<>
                    <View style={$accordionListItemIcon}>
                        <SimpleLineIcon name={'calendar'} color={palette.white} size={IconSize.ListItem}/>
                    </View>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'schedulers'}/></ListItem.Title>
                    </ListItem.Content>
                </>}
                isExpanded={expandedSchedulers}
                onPress={() => setExpandedSchedulers(!expandedSchedulers)}>
                <DividerGradient/>
                <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                    <SwitchRow
                        labelText={'disableTroubleInAutoArm'}
                        showExclamation={false}
                        isEnabled={disableTroubleInAutoArm}
                        onValueChange={(value) => handleDisableTroubleInAutoArm(value)}
                    />
                </ListItem>
                <DividerGradient/>
            </ListItem.Accordion>

            <DividerGradient/>

            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.SystemResponses, {hubId: selectedHubId})}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'list'} color={palette.white} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title>
                        <ListItemTitle title={'systemResponses'}/>
                    </ListItem.Title>
                </ListItem.Content>
                <ChevronIcon size={IconSize.Button} direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right}/>
            </ListItem>

            <DividerGradient/>
            <ListItem
                onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.ShabbatMode, {hubId: selectedHubId})}
                containerStyle={$listItem}>
                <SimpleLineIcon name={'fire'} color={palette.yellow} size={IconSize.ListItem}/>
                <ListItem.Content>
                    <ListItem.Title>
                        <ListItemTitle title={HUB_SETTINGS_NAVIGATIONS.ShabbatMode}/>
                    </ListItem.Title>
                </ListItem.Content>
                <ListItem.Title><ListItemValue style={{color: palette.gray3}} value={shabbatMode}/></ListItem.Title>
                <ChevronIcon size={IconSize.Button} direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right}/>
            </ListItem>
            <DividerGradient/>

            <DividerGradient/>
            <TouchableOpacity onPress={factoryResetWithoutZonesOnPress}>
                <ListItem containerStyle={$listItem}>
                    <SimpleLineIcon name={'loop'} color={palette.yellow} size={IconSize.ListItem}/>
                    <ListItem.Content>
                        <ListItem.Title>
                            <ListItemTitle title={t('factoryResetWithoutZones')}/>
                        </ListItem.Title>
                    </ListItem.Content>
                </ListItem>
            </TouchableOpacity>
            <DividerGradient/>
            <TouchableOpacity onPress={factoryResetOnPress}>
                <ListItem containerStyle={$listItem}>
                    <SimpleLineIcon name={'loop'} color={palette.orange} size={IconSize.ListItem}/>
                    <ListItem.Content>
                        <ListItem.Title>
                            <ListItemTitle title={t('factoryReset')}/>
                        </ListItem.Title>
                    </ListItem.Content>
                </ListItem>
            </TouchableOpacity>
            <DividerGradient/>

        </ScrollView>
    )
}
