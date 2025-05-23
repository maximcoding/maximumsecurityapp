import React, {useEffect, useState, useMemo} from "react";
import {ListItem} from "@rneui/base";
import {Platform, StyleSheet, Text, TextStyle, TouchableOpacity, View} from "react-native";
import DateTimePicker, {DateTimePickerEvent} from "@react-native-community/datetimepicker";
import {useTranslation} from "react-i18next";
import {useStore} from "../../store/app.store.ts";
import {readFirebase, updateFirebase} from "../../services/api.service.ts";
import {getDateTimeFormatted, getTimeFormatted, parseDateTime, parseTimeToDate} from "../../utils/formatDate.ts";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {Screen} from "../../components/Screen/Screen.tsx";
import {Loader} from "../../components/Loader.tsx";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {IconSvg} from "../../components";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import {IconName} from "../../assets";
import {IconSize} from "../../theme/sizing.ts";
import {palette, spacing} from "../../theme";
import {
    $accordionListItemIcon,
    $listItem,
    $listItemTitle,
    $textSmallGray,
    $textSmallWhite,
    $textWhite
} from "../../shared/styles.ts";
import {CONFIG_CACHE_KEY} from "./HubSettingsScreen.tsx";
import {cacheStorage} from "../../storage.ts";
import {isIOS} from "../../utils";


interface Daily {
    enable: number;
    days: string;
    startTime: string;
}

interface OneTime {
    enable: number;
    startDateTime: string;
}

const AutoArmScreen = () => {
    const {t} = useTranslation();
    const {selectedHubId, setIsLoading, isLoading} = useStore();
    const [config, setConfig] = useState({
        daily: {} as Daily,
        oneTime: {} as OneTime,
        startTime: "",
        startDateTime: "",
        selectedDays: [] as string[],
    });
    const [datePickerMode, setDatePickerMode] = useState('date');

    const [expanded, setExpanded] = useState({
        daily: true,
        oneTime: true,
    });
    const [showPicker, setShowPicker] = useState({
        time: false,
        dateTime: false,
    });

    useEffect(() => {
        fetchConfig();
    }, [selectedHubId]);

    const setConfigState = (res: any) => {
        setConfig({
            daily: res?.daily || {},
            oneTime: res?.oneTime || {},
            startTime: res?.daily?.startTime || getTimeFormatted(new Date()),
            startDateTime: res?.oneTime?.startDateTime || getDateTimeFormatted(new Date()),
            selectedDays: res?.daily?.days?.split(",") || [],
        });
    };

    const fetchConfig = async () => {
        if (!selectedHubId) {
            return
        }

        const cacheKey = `${CONFIG_CACHE_KEY}_${selectedHubId}`;

        try {
            setIsLoading(true);

            // Ensure proper async handling for MMKV & AsyncStorage
            const cachedData = await cacheStorage.getString(cacheKey);

            if (cachedData) {
                setConfigState(cachedData);
            }

            // 2️⃣ Fetch from Firebase if no cache
            const res = await readFirebase(`devices/${selectedHubId}/desired/configs/autoArm`);
            setConfigState(res);
            await cacheStorage.set(cacheKey, res);
        } catch (error) {
            console.error("Error fetching or caching config:", error);
        } finally {
            setIsLoading(false);
        }
    };


    const updateDaily = async (data: Daily) => {
        setConfig(prevConfig => ({
            ...prevConfig,
            daily: data,
        }));
        await updateFirebase(`devices/${selectedHubId}/desired/configs/autoArm/daily`, data);
    };

    const updateOneTime = async (data: OneTime) => {
        setConfig(prevConfig => ({
            ...prevConfig,
            oneTime: data,
        }));
        await updateFirebase(`devices/${selectedHubId}/desired/configs/autoArm/oneTime`, data);
    };

    const handleEnableDaily = async (val: boolean) => {
        const updatedDaily = {...config.daily, enable: Number(val)};
        await updateDaily(updatedDaily);
    };

    const handleDays = async (dayPressed: string) => {
        let currentDays = config.daily.days ? config.daily.days.split(",") : [];
        if (currentDays.includes(dayPressed)) {
            currentDays = currentDays.filter(day => day !== dayPressed);
        } else {
            currentDays.push(dayPressed);
        }
        const updatedDays = currentDays.sort().join(",");
        const updatedDaily = {...config.daily, days: updatedDays};
        setConfig(prevConfig => ({
            ...prevConfig,
            daily: updatedDaily,
            selectedDays: currentDays,
        }));
        await updateDaily(updatedDaily);
    };

    const handleEnableOneTime = (val: boolean) => {
        const updatedOneTime = {...config.oneTime, enable: Number(val)};
        updateOneTime(updatedOneTime);
    };

    const onChangeTime = (event: DateTimePickerEvent, value: Date) => {
        setShowPicker(prevShowPicker => ({
            ...prevShowPicker,
            time: Platform.OS === "ios",
        }));
        const updatedStartTime = getTimeFormatted(value);
        setConfig(prevConfig => ({
            ...prevConfig,
            startTime: updatedStartTime,
            daily: {
                ...prevConfig.daily,
                startTime: updatedStartTime,
            },
        }));
        updateDaily({...config.daily, startTime: updatedStartTime});
    };

    const onChangeDateTime = (event: DateTimePickerEvent, selectedDate: Date) => {
        let value = selectedDate;
        if (datePickerMode === "date") {
            setDatePickerMode('time');
        } else {
            const updatedDate = new Date(config.startDateTime);
            updatedDate.setHours(selectedDate.getHours());
            updatedDate.setMinutes(selectedDate.getMinutes());
        }
        setShowPicker(prevShowPicker => ({
            ...prevShowPicker,
            dateTime: Platform.OS === "ios",
        }));
        const updatedStartDateTime = getDateTimeFormatted(value);
        setConfig(prevConfig => ({
            ...prevConfig,
            startDateTime: updatedStartDateTime,
            oneTime: {
                ...prevConfig.oneTime,
                startDateTime: updatedStartDateTime,
            },
        }));
        updateOneTime({...config.oneTime, startDateTime: updatedStartDateTime});
        if (datePickerMode === "date") {
        } else {
            setDatePickerMode('date');
        }
    };

    const showTimepicker = () => setShowPicker(prevShowPicker => ({
        ...prevShowPicker,
        time: true,
    }));

    const showDatePicker = () => setShowPicker(prevShowPicker => ({
        ...prevShowPicker,
        dateTime: true,
    }));

    const datepickerValue = () => parseDateTime(config.startDateTime)


    return (
        <Screen>
            {isLoading && <Loader/>}
            <ListItem.Accordion
                icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
                containerStyle={$listItem}
                content={
                    <>
                        <IconSvg color={palette.gray1} style={$accordionListItemIcon} name={IconName.Scheduler}/>
                        <ListItem.Content>
                            <ListItem.Title>
                                <ListItemTitle title={"daily"}/>
                            </ListItem.Title>
                        </ListItem.Content>
                    </>
                }
                isExpanded={expanded.daily}
                onPress={() => setExpanded(prevExpanded => ({
                    ...prevExpanded,
                    daily: !prevExpanded.daily,
                }))}
            >
                <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                    <SwitchRow labelText={"enable"} showExclamation={false} isEnabled={config.daily.enable === 1}
                               onValueChange={handleEnableDaily}/>
                </ListItem>
                <DividerGradient/>

                <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                    <View style={{flexDirection: "row", alignItems: "center"}}>
                        <Text style={$text}>{t("days")}</Text>
                        <View style={styles.container}>
                            {["1", "2", "3", "4", "5", "6", "7"].map(day => (
                                <TouchableOpacity
                                    style={config.selectedDays.includes(day) ? styles.selectedDay : styles.defaultDay}
                                    key={day}
                                    onPress={() => handleDays(day)}
                                >
                                    <Text
                                        style={config.selectedDays.includes(day) ? $textSmallWhite : $textSmallGray}>{day}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </ListItem>
                <DividerGradient/>

                <ListItem containerStyle={$listItem}>
                    <ListItemInput
                        value={config.startTime}
                        onValuePress={showTimepicker}
                        valueButton={true}
                        placeholder={"startTime"}
                        title={"startTime"}
                    />
                    {showPicker.time && (
                        <DateTimePicker
                            testID="timePicker"
                            display={"clock"}
                            value={parseTimeToDate(config.startTime)}
                            mode={"time"}
                            is24Hour={true}
                            onChange={onChangeTime}
                        />
                    )}
                    {showPicker.dateTime && (
                        <DateTimePicker
                            testID="dateTimePicker"
                            value={datepickerValue()}
                            mode={datePickerMode}
                            is24Hour={true}
                            display="default"
                            onChange={onChangeDateTime}
                        />
                    )}
                </ListItem>
                <DividerGradient/>
            </ListItem.Accordion>
            <DividerGradient/>
            <ListItem.Accordion
                icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
                containerStyle={$listItem}
                content={
                    <>
                        <IconSvg color={palette.gray1} style={$accordionListItemIcon} name={IconName.Clock}/>
                        <ListItem.Content>
                            <ListItem.Title>
                                <ListItemTitle title={"oneTime"}/>
                            </ListItem.Title>
                        </ListItem.Content>
                    </>
                }
                isExpanded={expanded.oneTime}
                onPress={() => setExpanded(prevExpanded => ({
                    ...prevExpanded,
                    oneTime: !prevExpanded.oneTime,
                }))}
            >
                <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                    <SwitchRow labelText={"enable"} showExclamation={false} isEnabled={config.oneTime.enable === 1}
                               onValueChange={handleEnableOneTime}/>
                </ListItem>
                <DividerGradient/>

                <ListItem containerStyle={$listItem}>
                    <ListItemInput
                        placeholder={"startDateTime"}
                        value={config.startDateTime}
                        onValuePress={showDatePicker}
                        valueButton={true}
                        title={"startDateTime"}
                    />
                </ListItem>
                <DividerGradient/>
            </ListItem.Accordion>
        </Screen>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: spacing.sm
    },
    defaultDay: {
        width: 30,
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
    selectedDay: {
        width: 30,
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
});

const $text: TextStyle = {
    ...$textWhite,
    flex: 1,
    paddingRight: spacing.sm,
};

const $selectedDay: TextStyle = {
    width: 30,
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
};

export default React.memo(AutoArmScreen);
