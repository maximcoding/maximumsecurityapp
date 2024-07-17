import React, {useEffect, useState} from "react";
import {ListItem} from "@rneui/base";
import {Platform, StyleSheet, Text, TextStyle, TouchableOpacity, View} from "react-native";
import {useTranslation} from "react-i18next";
import DateTimePicker from '@react-native-community/datetimepicker';
import {useStore} from "../../store/app.store.ts";
import {readFirebase, updateFirebase} from "../../services/api.service.ts";
import {getDateTimeFormatted, getTimeFormatted, parseDateTime, parseTimeToDate} from "../../utils/formatDate.ts";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {Screen} from "../../components/Screen/Screen.tsx";
import {Loader} from "../../components/Loader.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {
    $accordionListItemIcon,
    $listItem,
    $listItemTitle,
    $textSmallGray,
    $textSmallWhite, $textWhite
} from "../../shared/styles.ts";
import {palette, spacing} from "../../theme";
import {SwitchRow} from "../Hubs/ZoneFeatures/components/shared/SwitchRow.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {IconSvg} from "../../components";
import {IconName} from "../../assets";
import {ListItemTitle} from "../../components/ListItem/ListItemTitle.tsx";
import {ListItemInput} from "../../components/ListItem/ListItemInput.tsx";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Daily {
    enable: number;
    days: string;
    startTime: string;
}

interface OneTime {
    enable: number;
    startDateTime: string;
}

const CONFIG_CACHE_KEY = "config_autoArm";

export const AutoArmScreen = () => {

    const [expandedDaily, setExpandedDaily] = useState(true);
    const [expandedOneTime, setExpandedOneTime] = useState(true);
    const [daily, setDaily] = useState<Daily>();
    const [oneTime, setOneTime] = useState<OneTime>();
    const [startTime, setStartTime] = useState();
    const [startDateTime, setStartDateTime] = useState();
    const [showTime, setShowTime] = useState(false);
    const [showDateTime, setShowDateTime] = useState(false);
    const {t} = useTranslation();
    const {selectedHubId, setIsLoading, isLoading} = useStore();

    const setConfigState = (res: any) => {
        setStartTime(res?.daily?.startTime || getTimeFormatted(new Date()));
        setStartDateTime(res?.oneTime?.startDateTime || getDateTimeFormatted(new Date()));
        setDaily(res?.daily);
        setSelectedDays(res?.daily?.days?.split(","));
        if (res?.oneTime) {
            setOneTime(res?.oneTime);
        }
    };
    const fetchConfig = async () => {
        const cacheKey = `${CONFIG_CACHE_KEY}_${selectedHubId}`;
        try {
            setIsLoading(true);
            const cachedData = await AsyncStorage.getItem(cacheKey);

            if (cachedData) {
                const res = JSON.parse(cachedData);
                setConfigState(res);
            } else {
                const res = await readFirebase(`devices/${selectedHubId}/desired/configs/autoArm`);
                await AsyncStorage.setItem(cacheKey, JSON.stringify(res));
                setConfigState(res);
            }
        } catch (error) {
            console.error("Error fetching config:", error.message);
        } finally {
            setIsLoading(false);
        }
    };
    const updateDaily = (hubId: string, data: any) => updateFirebase(`devices/${hubId}/desired/configs/autoArm/daily`, data);
    const updateOneTime = (hubId: string, data: any) => updateFirebase(`devices/${hubId}/desired/configs/autoArm/oneTime`, data);

    const handleEnableDaily = async (val) => {
        const obj = {...daily, enable: Number(val)};
        setDaily(obj);
        await updateDaily(selectedHubId, obj);
    }
    const handleDays = async (dayPressed: string) => {
        let current = [];
        if (daily?.days) {
            current = daily?.days?.split(',');
        }
        if (current?.includes(dayPressed)) {
            current = current.filter(day => +day !== +dayPressed);
        } else {
            if (current) {
                current.push(dayPressed);
            } else {
                current = [dayPressed];
            }
        }
        const updatedDays = current?.length ? current.sort().join(',') : '';
        const updatedDaily: Daily = {...daily, days: updatedDays};
        setDaily(updatedDaily);
        setSelectedDays(updatedDays);
        await updateDaily(selectedHubId, updatedDaily);
    }

    const handleEnableOneTime = async (val) => {
        const obj = {...oneTime, enable: Number(val)};
        setOneTime(obj);
        await updateOneTime(selectedHubId, obj);
    }

    const onChangeTime = async (event, value) => {
        setShowTime(Platform.OS === 'ios');
        const startTime = getTimeFormatted(value);
        setStartTime(startTime as any);
        const obj = {...daily, startTime};
        setDaily(obj);
        await updateDaily(selectedHubId, obj);
    }
    const onChangeDateTime = async (event, value) => {
        setShowDateTime(Platform.OS === 'ios');
        const startDateTime = getDateTimeFormatted(value);
        setStartDateTime(startDateTime as any);
        const obj: OneTime = {...oneTime, startDateTime};
        await updateOneTime(selectedHubId, obj);
    };


    const showTimepicker = () => {
        setShowTime(true);
    }

    const showDatePicker = () => {
        setShowDateTime(true)
    };

    const [selectedDays, setSelectedDays] = useState<string>();



    useEffect(() => {
        fetchConfig();
    }, [selectedHubId]);

    if (isLoading) {
        return <Loader/>
    }

    return (<Screen>
        <ListItem.Accordion
            icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.Button}/>}
            containerStyle={$listItem}
            content={
                <>
                    <IconSvg color={palette.gray1} style={[$accordionListItemIcon]} name={IconName.Scheduler}/>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle style={$listItemTitle} title={'daily'}/></ListItem.Title>
                    </ListItem.Content>
                </>
            }
            isExpanded={expandedDaily}
            onPress={() => setExpandedDaily(!expandedDaily)}>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <SwitchRow labelText={'enable'} showExclamation={false}
                           isEnabled={daily?.enable === 1}
                           onValueChange={value => handleEnableDaily(+value)}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={$text}>{t('days')}</Text>
                    <View style={styles.container}>
                        {['1', '2', '3', '4', '5', '6', '7'].map(day => (
                            <TouchableOpacity
                                style={selectedDays?.includes(day) ? $selectedDay : $defaultDay}
                                key={day} onPress={() => handleDays(day + '')}>
                                <Text
                                    style={selectedDays?.includes(day) ? $textSmallWhite : $textSmallGray}>{day}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem]}>
                <ListItemInput value={startTime + ''}
                               onValuePress={showTimepicker}
                               valueButton={true}
                               placeholder={'startTime'}
                               title={'startTime'}/>

                {showTime && (
                    <DateTimePicker
                        testID="timePicker"
                        display={'clock'}
                        value={parseTimeToDate(startTime)}
                        mode={'time'}
                        is24Hour={true}
                        onChange={onChangeTime}
                    />
                )}
                {showDateTime && (
                    <DateTimePicker
                        testID="dateTimePicker"
                        value={parseDateTime(startDateTime)}
                        mode={'date'}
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
                    <IconSvg color={palette.gray1} style={[$accordionListItemIcon]} name={IconName.Clock}/>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'oneTime'}/></ListItem.Title>
                    </ListItem.Content>
                </>
            }
            isExpanded={expandedOneTime}
            onPress={() => setExpandedOneTime(!expandedOneTime)}>
            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <SwitchRow labelText={'enable'} showExclamation={false}
                           isEnabled={oneTime?.enable === 1}
                           onValueChange={value => handleEnableOneTime(+value)}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem]}>
                <ListItemInput placeholder={'startDateTime'}
                               value={startDateTime ? startDateTime + '' : ''}
                               onValuePress={showDatePicker}
                               valueButton={true}
                               title={'startDateTime'}/>

            </ListItem>
            <DividerGradient/>
        </ListItem.Accordion>

    </Screen>)
}


const $defaultDay: TextStyle = {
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
}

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
        ...$defaultDay,
        backgroundColor: palette.green2,
        color: palette.white,
    },
});


const $text: TextStyle = {
    ...$textWhite,
    flex: 1,
    paddingRight: spacing.sm,
}

const $selectedDay: TextStyle = {
    ...$defaultDay,
    backgroundColor: palette.green2,
    color: palette.white,
}
