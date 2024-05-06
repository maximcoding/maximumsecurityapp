import {readFirebase, updateFirebase} from "../../../services/api.service";
import {useStore} from "../../../store/app.store";
import React, {useEffect, useState} from "react";
import {Loader} from "../../../components/Loader";
import {Screen} from "../../../components/Screen/Screen";
import {ListItem} from "@rneui/base";
import {
    $accordionListItemIcon,
    $listItem,
    $textSmallGray,
    $textWhite
} from "../../../shared/styles";
import {palette, spacing} from "../../../theme";
import {ListItemInput} from "../../../components/ListItem/ListItemInput";
import {DividerGradient} from "../../../components/DividerGradient";
import {SwitchRow} from "../../Hubs/ZoneFeatures/components/shared/SwitchRow";
import {Platform, StyleSheet, Text, TextStyle, TouchableOpacity, View} from "react-native";
import {useTranslation} from "react-i18next";
import {ChevronIcon, ChevronIconDir} from "../../../components/Header/ChevronIcon";
import {IconSize} from "../../../theme/sizing";
import {Button, IconSvg} from "../../../components";
import {IconName} from "../../../assets";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import DateTimePicker from '@react-native-community/datetimepicker';

interface Daily {
    enable: number;
    days: string;
    startTime: string;
}

interface OneTime {
    enable: number;
    startDateTime: string;
}

export const AutoArmScreen = () => {

    const [expandedDaily, setExpandedDaily] = useState(false);
    const [expandedOneTime, setExpandedOneTime] = useState(false);

    const {t} = useTranslation();
    const {selectedHubId, setIsLoading, isLoading} = useStore();
    const fetch = async (hubId: string) => readFirebase(`devices/${hubId}/desired/configs/autoArm`);
    const updateDaily = (hubId: string, data: any) => updateFirebase(`devices/${hubId}/desired/configs/autoArm/daily`, data);
    const updateOneTime = (hubId: string, data: any) => updateFirebase(`devices/${hubId}/desired/configs/autoArm/oneTime`, data);

    const [daily, setDaily] = useState<Daily>();
    const [oneTime, setOneTime] = useState<OneTime>();

    const handleEnableDaily = async (val) => {
        const obj = {...daily, enable: Number(val)};
        setDaily(obj);
        await updateDaily(selectedHubId, obj);
    }
    const handleDays = async (days: any) => {
        const obj = {...daily, days};
        setDaily(obj);
        await updateDaily(selectedHubId, obj);
    }

    const handleStartTime = async (startTime: string) => {
        const obj = {...daily, startTime};
        setDaily(obj);
        await updateDaily(selectedHubId, obj);
    }

    const handleEnableOneTime = async (val) => {
        const obj = {...oneTime, enable: Number(val)};
        setOneTime(obj);
        await updateOneTime(selectedHubId, obj);
    }
    const handleStartDateTimeOneTime = async (startDateTime) => {
        const obj: OneTime = {...oneTime, startDateTime};
        await updateOneTime(selectedHubId, obj);
    }


    const [date, setDate] = useState(new Date());
    const [mode, setMode] = useState('time');
    const [show, setShow] = useState(false);

    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShow(Platform.OS === 'ios');
        setDate(currentDate);
    };

    const showMode = (currentMode) => {
        setShow(true);
        setMode(currentMode);
    };

    const showTimepicker = () => {
        showMode('time');
    };

    const [selectedDays, setSelectedDays] = useState([]);

    const handleDayToggle = (day) => {
        setSelectedDays(prev => {
            const currentIndex = prev.indexOf(day);
            const newSelectedDays = [...prev];

            if (currentIndex === -1) {
                newSelectedDays.push(day); // Add day if not already selected
            } else {
                newSelectedDays.splice(currentIndex, 1); // Remove day if already selected
            }

            // Sort days numerically to maintain the order 1, 2, 3...
            newSelectedDays.sort((a, b) => a - b);

            return newSelectedDays;
        });
    };

    useEffect(() => {
        setIsLoading(true);
        fetch(selectedHubId).then((res) => {
            setDaily(res?.daily);
            setOneTime(res?.oneTime);
            setIsLoading(false);
        });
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
                        <ListItem.Title><ListItemTitle title={'daily'}/></ListItem.Title>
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
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                }}>
                    <Text style={$text}>{t('days')}</Text>
                    <View style={styles.container}>
                        {[1, 2, 3, 4, 5, 6, 7].map(day => (
                            <TouchableOpacity
                                style={selectedDays.includes(day) ? $selectedDay : $defaultDay}
                                key={day} onPress={() => handleDayToggle(day)}>
                                <Text style={$textSmallGray}>{day}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                {/*<ListItemInput placeholder={'days'} value={daily?.days ? daily?.days + '' : ''}*/}
                {/*               onChange={value => handleDays(value)}*/}
                {/*               title={'days'}/>*/}
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <ListItemInput placeholder={'startTime'} value={daily?.startTime ? daily?.startTime + '' : ''}
                               onChange={value => handleStartTime(value)}
                               onValuePress={showTimepicker}
                               valueButton={true}
                               title={'startTime'}/>
                {show && (
                    <DateTimePicker
                        testID="dateTimePicker"
                        value={date}
                        mode={mode}
                        is24Hour={true}
                        display="default"
                        onChange={onChange}
                    />
                )}
            </ListItem>

            <DividerGradient/>

        </ListItem.Accordion>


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

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <ListItemInput placeholder={'startDateTime'}
                               value={oneTime?.startDateTime ? oneTime.startDateTime + '' : ''}
                               onChange={value => handleStartDateTimeOneTime(value)}
                               title={'startDateTime'}/>
            </ListItem>
            <DividerGradient/>
        </ListItem.Accordion>

    </Screen>)
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: spacing.sm
    },
});

const $text: TextStyle = {
    ...$textWhite,
    flex: 1,
    paddingRight: spacing.sm,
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

const $selectedDay: TextStyle = {
    ...$defaultDay,
}
