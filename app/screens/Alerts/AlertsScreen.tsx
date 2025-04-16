import React, {FC, useEffect, useRef, useState} from "react";
import {
    $listItem,
    $rowCenter,
    $screenPadding,
    $textBold, $textMiniGray, $textMiniWhite,
    $textSmallGray, $textSmallWhite,
    $textWhite
} from "../../shared/styles";
import {Screen} from "../../components/Screen/Screen";
import {fontSize, palette, spacing, typography} from "../../theme";
import {ListItem} from "@rneui/base";
import {IconName, ImagePng} from "../../assets";
import {DividerGradient} from "../../components/DividerGradient";
import {Image, ImageStyle, ScrollView, Text, View} from "react-native";
import {SegmentedControl} from "../../components/SegmentedControl/SegmentedControl";
import {databaseRef, DBEventType, useApiService} from "../../services/api.service.ts";
import {useStore} from "../../store/app.store.ts";
import {flatMap, groupByProperty} from "../../utils";
import {useTranslation} from "react-i18next";
import {getDaysAgoLabel} from "../../utils/formatDate.ts";
import {responsiveSize} from "../../utils/responsive.ts";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon.tsx";
import {IconSize} from "../../theme/sizing.ts";
import {useUserAcl} from "../../hooks/useUserAcl.tsx";
import {UserRole} from "../../types";
import {Loader} from "../../components/Loader.tsx";
import {IconSvg} from "../../components";
import {Avatar} from "../../components/Avatar/Avatar.tsx";

import moment from "moment";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import HubSelection from "./HubSelection.tsx";
import {isHex} from "../../utils/detector-utils.ts";

const enum SegmentEnum {
    allActivity = 'allActivity',
    motion = 'motion',
    alarm = 'alarm',
    arm = 'Arm',
    disarm = 'Disarm',
    trouble = "Trouble"
}

export const AlertsScreen: FC<any> = ({route}) => {

    const {role} = useUserAcl();
    const {t} = useTranslation();
    const {getHubAlerts} = useApiService();

    const pickerRef = useRef();

    const body = route?.params?.body;
    const {uid, selectedHubId, getCachedImage, addToCacheImage, selectedHubName, hubs, selectHub} = useStore();

    const [expanded, setExpanded] = useState(false);
    const iconColor = expanded ? palette.green : palette.gray1;
    const [users, setUsers] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [groupedList, setGroupedList] = useState([]);
    const [days, setDays] = useState([]);
    const [initialList, setInitialList] = useState([]);

    const [selectedSegment, setSelectedSegment] = useState(SegmentEnum.allActivity);
    const [segmentOptions, setSegmentOptions] = useState(Object.keys(SegmentEnum)
        .map(item => ({title: t(item), value: item})));

    const {downloadImage, getUser, getUsersByHubID} = useApiService();
    const getUserImage = async (userUID: string) => {
        try {
            return await downloadImage(`images/users/${userUID}`);
        } catch (e) {
            console.log('no user image', userUID);
        }
    }
    const [userImage, setUserImage] = useState<string>();

    function splitMessage(message) {
        const regex = /(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2} \+\d{4})(.*)/;
        const match = message.match(regex);

        if (match) {
            const timestamp = match[1].trim();
            const content = match[2].trim();
            return {timestamp, content};
        } else {
            return null;
        }
    }

    const loadUserImage = async (userUID: string) => {
        if (!userUID) {
            return;
        }
        const image = getCachedImage(userUID);
        if (image) {
            return image;
        }
        try {
            const image = await getUserImage(userUID);
            if (image) {
                addToCacheImage(userUID, image);
                return image;
            }
        } catch (e) {
            console.log('getUserImage err : ', e);
        }
    }

    const open = () => {
        if (pickerRef.current) {
            pickerRef.current?.focus();
        }
    }

    const close = () => {
        if (pickerRef.current) {
            pickerRef.current?.blur();
        }
    }

    const buildSortedList = (messages) => {
        const buildList = messages?.map(message => {
            const user = users.find(user => user.id.startsWith(message.userName));
            return {
                user,
                selectedHubId: message.userName === selectedHubId ? selectedHubId : null,
                ...message,
                daysAgo: getDaysAgoLabel(message.timeStamp, t),
                timestamp: message.timeStamp,
            };
        });
        const sortedList = buildList.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setInitialList(sortedList);
        return sortedList;
    }
    const groupByDayList = (sortedData: any[]) => {
        const groupByDays = groupByProperty(sortedData, 'daysAgo');
        setGroupedList(groupByDays);
    }

    useEffect(() => {
        if (users.length || !selectedHubId) {
            return;
        }
        getUsersByHubID(selectedHubId)
            .then(async (res) => {
                const flatUsers = flatMap(res);
                const data = await Promise.all(flatUsers.map(async (user) => {
                    try {
                        const image = loadUserImage(user.id);
                        return {
                            ...user,
                            image: image
                        }
                    } catch (e) {
                        console.log('no image for user', user.id);
                    }
                    return user;
                }));
                setUsers(data);
            }).catch(err => console.log('getUsersByHubID error ->', err));
    }, [selectedHubId]);

    useEffect(() => {
        if (alerts.length || !uid || !selectedHubId) {
            return;
        }
        // NOT LISTENING TO DB
        // getHubAlerts(uid, selectedHubId)
        //     .then(res => {
        //         const messageKeys = Object.keys(res).filter(key => key !== '(push)');
        //         const messages = messageKeys.map(key => {
        //             return res[key] && res[key].message ? JSON.parse(res[key].message) : ''
        //         });
        //         setAlerts(messages);
        //     })
        //     .catch(err => console.log('getHubAlerts error ->', err));

        // LISTENING TO DB
        const snapshotCallback = (snapshot) => {
            if (snapshot) {
                const res = snapshot.val();
                if (res) {
                    const messageKeys = Object.keys(res).filter(key => key !== '(push)');
                    if (messageKeys) {
                        const messages = messageKeys?.map(key => {
                            return res[key] && res[key].message ? JSON.parse(res[key].message) : ''
                        });
                        if (messages.length) {
                            setAlerts(messages);
                        }
                    }
                }
            }
        }
        const ref = databaseRef(`users/${uid}/alerts/${selectedHubId}`);
        ref.on(DBEventType.value, snapshotCallback);
        return () => {
            ref.off(DBEventType.value, snapshotCallback);
        }

    }, [uid, selectedHubId]);

    useEffect(() => {
        if (alerts.length && users.length) {
            groupByDayList(buildSortedList(alerts));
        }
    }, [users, alerts]);

    useEffect(() => {
        switch (selectedSegment) {
            case SegmentEnum.allActivity:
                setGroupedList(initialList);
                break;
            case SegmentEnum.alarm:
                // setList(list?.filter(alert => alert.eveQual === 'Alarm'));
                break;
        }
    }, [selectedSegment]);

    if (!selectedHubId) {
        return <Screen style={{flex: 1, alignItems: 'center', alignContent: 'center', justifyContent: 'center'}}>
            <Image source={ImagePng.HubBlack} style={$imageLarge}/>
            <Text style={[$textBold, $textWhite]}>{t('No hub data')}</Text>
        </Screen>
    }

    if (!role) {
        return <Loader/>
    }
    if (role === UserRole.Technician) {
        return <Screen style={{flex: 1, alignItems: 'center', alignContent: 'center', justifyContent: 'center'}}>
            <Image source={ImagePng.HubBlack} style={$imageLarge}/>
            <Text style={[$textBold, $textWhite]}>{t('userNotSupported')}</Text>
        </Screen>
    }

    const handleSelectSegment = (value: string) => {
        setSelectedSegment(value);
        let data = [];
        if (value === SegmentEnum.alarm) {
            data = initialList.filter(alert => alert.eveQual === 'Alarm');
        }
        if (value === SegmentEnum.arm) {
            data = initialList.filter(alert => alert.eveQual === 'Armed');
        }
        if (value === SegmentEnum.disarm) {
            data = initialList.filter(alert => alert.eveQual === 'DisArmed');
        }
        if (value === SegmentEnum.motion) {
            data = initialList.filter(alert => alert.eveQual === 'Motion');
        }
        if (value === SegmentEnum.allActivity) {
            groupByDayList(buildSortedList(alerts));
        } else {
            groupByDayList(data);
        }
    };

    const renderAlertIcon = (alert) => {
        if (['Armed', 'DisArmed'].includes(alert.eveQual)) {
            return <View style={$icon}>
                <IconSvg name={alert.eveQual === 'DisArmed' ? IconName.Disarm : IconName.Arm}
                         color={alert.eveQual === 'Disarmed' ? palette.orange : palette.green}/>
            </View>
        }
        if (alert.eveQual === 'Alarm') {
            return <SimpleLineIcon name={'exclamation'} color={palette.orange} size={18}/>;
        } else {
            return <SimpleLineIcon name={'cursor-move'} color={palette.white} size={18}/>;
        }
    }

    return (<Screen style={{}}>
            <View style={{justifyContent: 'center'}}>
                <HubSelection/>
                <View style={{paddingTop: 20, ...$screenPadding}}>
                    <SegmentedControl
                        onSelect={value => handleSelectSegment(value)}
                        selected={selectedSegment}
                        options={segmentOptions}/>
                </View>
            </View>
            <ScrollView>
                {Object.keys(groupedList)?.map((daysAgo, index) => {
                    return <View key={daysAgo}>
                        <View style={{alignSelf: 'center', paddingTop: spacing.md}}>
                            <Text style={[$textSmallWhite, $rowCenter, $textBold]}>{t(daysAgo)}</Text>
                        </View>
                        {!!groupedList[daysAgo]?.length && groupedList[daysAgo]?.map((alert, index) => {
                            return <View key={alert.timestamp}>
                                <ListItem containerStyle={$listItem} topDivider={false}>
                                    {renderAlertIcon(alert)}
                                    <ListItem.Content>
                                        <View style={$rowCenter}>
                                            {alert.selectedHubId ?
                                                <Image source={ImagePng.HubBlack} style={$alertImage}/> :
                                                <Avatar disableUpload={true} showCircle={false} userUrl={alert.image}
                                                        style={$alertImage} placeholderHeight={67}
                                                        placeholderWidth={67}/>
                                            }
                                            <View>
                                                <View style={$rowCenter}>
                                                    <Text
                                                        style={$textSmallGray}>{moment(alert.timestamp).format('hh:mm A')}</Text></View>
                                                <View style={$rowCenter}>
                                                    <Text
                                                        style={$textMiniWhite}>{alert.eveQual + ' | ' + alert.msgText}</Text></View>
                                            </View>
                                        </View>
                                    </ListItem.Content>
                                    {/*<TouchableOpacity onPress={() => {}}>*/}
                                    {/*    <ListItem.Title><ListItemValue value={alert?.message}/></ListItem.Title>*/}
                                    {/*</TouchableOpacity>*/}
                                    <ChevronIcon direction={ChevronIconDir.right} size={IconSize.RoundButton}/>
                                </ListItem>
                                <DividerGradient/>
                            </View>
                        })}
                    </View>
                })}
            </ScrollView>
        </Screen>
    )
}

const $alertImage: ImageStyle = {
    height: responsiveSize(26),
    width: responsiveSize(26),
    marginRight: 10
}

const $icon = {
    width: responsiveSize(IconSize.ListItem),
    height: responsiveSize(IconSize.ListItem),
    bottom: 2,
}

const $imageLarge: ImageStyle = {
    height: responsiveSize(110),
    width: responsiveSize(110),
}
