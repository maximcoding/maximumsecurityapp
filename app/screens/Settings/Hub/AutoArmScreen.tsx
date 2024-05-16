import {readFirebase, updateFirebase} from "../../../services/api.service";
import {useStore} from "../../../store/app.store";
import React, {useEffect, useState} from "react";
import {Loader} from "../../../components/Loader";
import {Screen} from "../../../components/Screen/Screen";
import {ListItem} from "@rneui/base";
import {
    $accordionListItemIcon,
    $listItem,
    $textSmallGray, $textSmallGreen, $textSmallWhite,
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
import {IconSvg} from "../../../components";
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

    const [expandedDaily, setExpandedDaily] = useState(true);
    const [expandedOneTime, setExpandedOneTime] = useState(false);

    const {t} = useTranslation();
    const {selectedHubId, setIsLoading, isLoading} = useStore();
    const fetch = async (hubId: string) => readFirebase(`devices/${hubId}/desired/configs/autoArm`);
    const updateDaily = (hubId: string, data: any) => updateFirebase(`devices/${hubId}/desired/configs/autoArm/daily`, data);
    const updateOneTime = (hubId: string, data: any) => updateFirebase(`devices/${hubId}/desired/configs/autoArm/oneTime`, data);

    const [daily, setDaily] = useState<Daily>();
    const [oneTime, setOneTime] = useState<OneTime>();
    const [startTime, setStartTime] = useState<any>();
    const [startDateTime, setStartDateTime] = useState<any>()
    const handleEnableDaily = async (val) => {
        const obj = {...daily, enable: Number(val)};
        setDaily(obj);
        await updateDaily(selectedHubId, obj);
    }
    const handleDays = async (dayPressed: string) => {
        let current = [];
        if (daily.days) {
            current = daily.days.split(',');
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


    const [showTime, setShowTime] = useState(false);
    const [showDateTime, setShowDateTime] = useState(false);

    const onChangeTime = async (event, value) => {
        console.log(value);
        setShowTime(Platform.OS === 'ios');
        await handleStartTime(value);
    }
    const onChangeDateTime = async (event, value) => {
        setShowDateTime(Platform.OS === 'ios');
        await handleStartDateTimeOneTime(value);
    };


    const showTimepicker = () => setShowTime(true);

    const showDatePicker = () => {
        console.log('aaaa');
        setShowDateTime(true)
    };

    const [selectedDays, setSelectedDays] = useState<string>();


    useEffect(() => {
        setIsLoading(true);
        fetch(selectedHubId).then((res) => {
            setStartTime(new Date(res?.daily?.startTime));
            setStartDateTime(new Date(res?.oneTime?.startDateTime));
            setDaily(res?.daily);
            setSelectedDays(res?.daily?.days);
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
                {/*<ListItemInput placeholder={'days'} value={daily?.days ? daily?.days + '' : ''}*/}
                {/*               onChange={value => handleDays(value)}*/}
                {/*               title={'days'}/>*/}
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <ListItemInput placeholder={'startTime'} value={daily?.startTime ? daily?.startTime + '' : ''}
                               onValuePress={showTimepicker}
                               valueButton={true}
                               title={'startTime'}/>
                {showTime && (
                    <DateTimePicker
                        testID="dateTimePicker"
                        value={startTime}
                        mode={'time'}
                        is24Hour={true}
                        display="default"
                        onChange={onChangeTime}
                    />
                )}
                {showDateTime && (
                    <DateTimePicker
                        testID="dateTimePicker"
                        value={startDateTime}
                        mode={'date'}
                        is24Hour={true}
                        display="default"
                        onChange={onChangeDateTime}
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
                               value={oneTime?.startDateTime ? oneTime?.startDateTime + '' : ''}
                               onValuePress={showDatePicker}
                               valueButton={true}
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
    backgroundColor: palette.green2,
    color: palette.white,
}
