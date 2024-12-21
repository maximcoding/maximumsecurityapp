import {Alert, Platform, Text, TextStyle, View} from "react-native";
import {getTimeFormatted, parseTimeToDate} from "../../utils/formatDate.ts";
import React, {useEffect, useMemo, useState} from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
    $borderRadius, $disabled,
    $listItem,
    $screenPadding, $textSmall
} from "../../shared/styles.ts";
import {useApiService} from "../../services/api.service.ts";
import {AutoArmSet, SystemParams} from "../../types/systemParams.ts";
import {ListItem} from "@rneui/base";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {palette, spacing} from "../../theme";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import Icon, {IconType} from "react-native-dynamic-vector-icons";
import {Picker} from "@react-native-picker/picker";
import {useTranslation} from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {Loader} from "../../components/Loader.tsx";
import {$transparentButtonStyle, Button, ScreenX} from "../../components";
import {cmdShabbatModeStart, cmdShabbatModeStop} from "../../services/commands.ts";
import {useStore} from "../../store/app.store.ts";


export enum ShabbatMode {
    Disabled,
    AutoAlwaysOn = 1,
    ManualOnly,
    AutoManual = 3
}

export const ShabbatModeText = {
    [ShabbatMode.Disabled]: 'disabled',
    [ShabbatMode.AutoAlwaysOn]: 'alwaysOn',
    [ShabbatMode.ManualOnly]: 'manualOnly',
    [ShabbatMode.AutoManual]: 'autoManual',
}

const enum ArmDisarm {
    arm = 'arm',
    disarm = 'disarm'
}

const CONFIG_CACHE_KEY = "shabbatModeConfig";

export const ShabbatModeScreen = ({route}) => {

    const selectedHubId = route?.params?.hubId;
    const {uid} = useStore();
    const [isLoading, setIsLoading] = useState(false);
    const [mode, setMode] = useState<ShabbatMode>();
    const [showTime, setShowTime] = useState(false);
    const [armDisarm, setArmDisarm] = useState<ArmDisarm>();
    const [activeID, setActiveID] = useState<string>();
    const [calenderTime, setCalendarTime] = useState<any>();
    const [autoArmSetsIds, setAutoArmSetsIds] = useState<string[]>();
    const [autoArmSets, setAutoArmSets] = useState<{ [key: string]: AutoArmSet }>();
    const [shabbatStartTime, setShabbatStartTime] = useState();
    const [shabbatAutoArmTime, setShabbatAutoArmTime] = useState();

    const {t} = useTranslation();
    const {getSysParams, updateShabbatAutoArm, updateShabbatMode} = useApiService();

    const showTimepicker = (id: string, armDisarm: ArmDisarm) => {
        const value = autoArmSets[id][armDisarm];
        setShowTime(true);
        setActiveID(id);
        setArmDisarm(armDisarm);
        setCalendarTime(value);
    }

    const setConfigState = (shabbatConfig: any) => {
        setMode(shabbatConfig.mode);
        setAutoArmSets(shabbatConfig.autoArmSets);
        setShabbatStartTime(shabbatConfig.shabbatModeTime);
        setShabbatAutoArmTime(shabbatConfig.shabbatAutoArmTime);
        const ids = Object.keys(shabbatConfig.autoArmSets)?.filter((key) => +key !== 0);
        setAutoArmSetsIds(ids);
    };

    const fetchShabbatConfig = async () => {
        const cacheKey = `${CONFIG_CACHE_KEY}_${selectedHubId}`;
        try {
            setIsLoading(true);
            const cachedData = await AsyncStorage.getItem(cacheKey);
            if (cachedData) {
                const sysParams: SystemParams = JSON.parse(cachedData);
                setConfigState(sysParams.shabbat);
            } else {
                const sysParams: SystemParams = await getSysParams(selectedHubId);
                await AsyncStorage.setItem(cacheKey, JSON.stringify(sysParams));
                setConfigState(sysParams.shabbat);
            }
        } catch (error) {
            Alert.alert("Error fetching config:", error.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (selectedHubId) {
            fetchShabbatConfig();
        }
    }, [selectedHubId]);

    const handleMode = (value: number) => {
        try {
            updateShabbatMode(selectedHubId, value);
            setMode(value);
        } catch (e) {
            Alert.alert(e.message);
        }
    }

    const onChangeTime = async (event, value) => {
        try {
            setShowTime(Platform.OS === 'ios');
            const time = getTimeFormatted(value);
            let obj = autoArmSets[activeID];
            obj = {...obj, [armDisarm]: time};
            updateShabbatAutoArm(selectedHubId, activeID, obj);
            let settings = autoArmSets;
            settings[activeID] = obj;
            setAutoArmSets(settings);
            setCalendarTime(time);
        } catch (e) {
            Alert.alert(e.message);
        }
    }

    const handleEnabled = (id: string, value: boolean) => {
        try {
            let obj = autoArmSets[id];
            obj = {...obj, enabled: value ? 1 : 0}
            let settings = {...autoArmSets};
            settings[id] = obj;
            setIsLoading(true);
            updateShabbatAutoArm(selectedHubId, id, obj)
                .then(() => setAutoArmSets(settings))
                .catch(err => console.log('updateShabbatAutoArm', err));
        } catch (e) {
            Alert.alert(e.message);
        }
        setIsLoading(false);
    }

    const startShabatMode = async () => await cmdShabbatModeStart(selectedHubId, uid, () => {
    });

    const stopShabatMode = async () => await cmdShabbatModeStop(selectedHubId, uid, () => {
    });

    const isAutoArmEnabled = (value: number) => value === 1;

    const labelText = (id: string) => t('autoArm') + ' ' + id;


    const memoizedPickerItems = useMemo(() => {
        return [ShabbatMode.ManualOnly, ShabbatMode.AutoManual, ShabbatMode.AutoAlwaysOn, ShabbatMode.Disabled]
            .map((modeValue) => (<Picker.Item
                key={modeValue}
                style={mode === modeValue ? $selectedPicker : $pickerItem}
                label={t(ShabbatModeText[modeValue])}
                value={modeValue}
            />));
    }, [mode, t]);

    return (<ScreenX preset={'scroll'} contentContainerStyle={{flex: 1}} safeAreaEdges={["top", "bottom"]}>
        {isLoading && <Loader/>}
        <ListItem containerStyle={$listItem} topDivider={false}>
            <Icon type={IconType.Feather} name={'calendar'} size={IconSize.Button} color={'yellow'}/>
            <ListItem.Content>
                <ListItem.Title><ListItemTitle title={t('mode')}/></ListItem.Title>
            </ListItem.Content>
            <Picker
                mode={'dropdown'}
                style={$picker} selectedValue={mode} onValueChange={(itemValue) => handleMode(itemValue)}>
                {memoizedPickerItems}
            </Picker>
        </ListItem>

        {/*<SwitchRow*/}
        {/*    disabled={mode === ShabbatMode.Disabled}*/}
        {/*    labelText={'start'} showExclamation={false}*/}
        {/*    isEnabled={shabbatAutoArmTime}*/}
        {/*    onValueChange={value => handleEnabled(id, value)}/>*/}
        {/*<DividerGradient/>*/}
        {autoArmSetsIds?.map((id: string) => (
            <View key={id}>
                <ListItem
                    disabled={mode === ShabbatMode.Disabled}
                    containerStyle={[$listItem, mode === ShabbatMode.Disabled ? $disabled : {}]} topDivider={false}>
                    <Icon type={IconType.Feather} name={'clock'} size={IconSize.Button} color={palette.white}/>
                    <ListItem.Content>
                        <SwitchRow
                            disabled={mode === ShabbatMode.Disabled}
                            labelText={labelText(id)} showExclamation={false}
                            isEnabled={autoArmSets[id]?.enabled === 1}
                            onValueChange={value => handleEnabled(id, value)}/>
                    </ListItem.Content>
                </ListItem>
                <DividerGradient/>
                {isAutoArmEnabled(autoArmSets[id]?.enabled) && <View>
                    <ListItem containerStyle={[$row, mode === ShabbatMode.Disabled ? $disabled : {}]}>
                        <ListItemInput value={autoArmSets[id]?.arm + ''}
                                       onValuePress={() => showTimepicker(id, ArmDisarm.arm)}
                                       valueButton={true}
                                       placeholder={'arm'}
                                       title={'arm'}/>
                    </ListItem>
                    <ListItem containerStyle={[$row, mode === ShabbatMode.Disabled ? $disabled : {}]}>
                        <ListItemInput value={autoArmSets[id]?.disarm + ''}
                                       onValuePress={() => showTimepicker(id, ArmDisarm.disarm)}
                                       valueButton={true}
                                       placeholder={'disarm'}
                                       title={'disarm'}/>
                    </ListItem>
                    <DividerGradient/>
                </View>}
            </View>
        ))}
        {showTime && <DateTimePicker
            testID="timePicker"
            display={'clock'}
            value={parseTimeToDate(calenderTime)}
            mode={'time'}
            is24Hour={true}
            onChange={onChangeTime}
        />}
    </ScreenX>)
}

const $row = [$listItem, {paddingVertical: spacing.xxs}];
const $picker: TextStyle = {
    paddingHorizontal: 0,
    marginHorizontal: 0,
    marginVertical: 0,
    paddingVertical: 0,
    maxHeight: 54,
    width: 150,
    borderRadius: $borderRadius
};


const $selectedPicker: TextStyle = {
    ...$textSmall,
    color: palette.white
}

const $pickerItem: TextStyle = {
    ...$textSmall,
    color: palette.gray3
}
