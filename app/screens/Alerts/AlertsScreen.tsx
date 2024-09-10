import React, {FC, useEffect, useRef, useState} from "react";
import {
    $borderRadius,
    $listItem,
    $rowCenter,
    $screenPadding,
    $text,
    $textBold,
    $textSmall,
    $textWhite
} from "../../shared/styles";
import {Screen} from "../../components/Screen/Screen";
import {palette, spacing} from "../../theme";
import {ListItem} from "@rneui/base";
import {IconName, ImagePng} from "../../assets";
import {DividerGradient} from "../../components/DividerGradient";
import {Image, ImageStyle, ScrollView, Text, TextStyle, TouchableOpacity, View} from "react-native";
import {SegmentedControl} from "../../components/SegmentedControl/SegmentedControl";
import {useApiService} from "../../services/api.service.ts";
import {useStore} from "../../store/app.store.ts";
import {flatMap} from "../../utils";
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
import {Picker} from "@react-native-picker/picker";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";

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

    const [isArmed, setIsArmed] = useState(false);
    const pickerRef = useRef();

    const body = route?.params?.body;
    const {uid, selectedHubId, getCachedImage, addToCacheImage, selectedHubName, hubs, selectHub} = useStore();

    const [expanded, setExpanded] = useState(false);
    const iconColor = expanded ? palette.green : palette.gray1;
    const [isLoading, setIsLoading] = useState(false);
    const [users, setUsers] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [list, setList] = useState([]);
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

    const handleHubChange = (hubId) => {
        setIsLoading(true);
        selectHub(hubId);
        setTimeout(() => {
            setIsLoading(false);
        }, 100)
    }

    useEffect(() => {
        if (users.length) {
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
        if (alerts.length) {
            return;
        }
        getHubAlerts(uid, selectedHubId)
            .then(res => setAlerts(flatMap(res).map(alert => {
                alert.message = JSON.parse(alert.message);
                return alert;
            })))
            .catch(err => console.log('getHubAlerts error ->', err));
    }, [uid, selectedHubId]);

    useEffect(() => {
        if (alerts.length && users.length) {
            const res = alerts?.map(alert => {
                const user = users.find(user => user.id.startsWith(alert.message.userName));
                return {
                    user,
                    selectedHubId: alert.message.userName === selectedHubId ? selectedHubId : null,
                    ...alert.message,
                    timestamp: alert?.message.timeStamp
                };
            });
            setList(res);
            setInitialList(res);
        }
    }, [users, alerts]);

    useEffect(() => {
        switch (selectedSegment) {
            case SegmentEnum.allActivity:
                setList(initialList);
                break;
            case SegmentEnum.alarm:
                // setList(list?.filter(alert => alert.eveQual === 'Alarm'));
                break;
        }
    }, [selectedSegment]);


    const handleOnPressHub = (hubId) => {
        // selectHub(hubId);
        // navigation.goBack();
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
    };

    const renderAlertIcon = (alert) => {
        if (['Armed', 'DisArmed'].includes(alert.eveQual)) {
            return <View style={$icon}>
                <IconSvg name={alert.eveQual === 'DisArmed' ? IconName.Disarm : IconName.Arm}
                         color={alert.eveQual === 'Disarmed' ? palette.orange : palette.green}/>
            </View>
        }
        if (alert.eveQual === 'Alarm') {
            return <SimpleLineIcon name={'exclamation'} color={palette.disabled} size={30}/>;
        } else {
            return <SimpleLineIcon name={'cursor-move'} color={palette.disabled} size={30}/>;
        }
    }

    return (<Screen style={{}}>
            <View style={{justifyContent: 'center'}}>
                <TouchableOpacity
                    onPress={() => handleOnPressHub(selectedHubName)}
                    style={{...$screenPadding, flexDirection: 'row', alignSelf: 'center'}}>
                    <Image source={isArmed ? ImagePng.ArmedHub : ImagePng.DisarmedHub} style={$image}/>
                    <View style={{}}>
                        <View style={$rowCenter}>
                            <View style={{paddingHorizontal: spacing.md}}>
                                <Text style={[$textWhite, $textBold]}>
                                    {selectedHubName}
                                </Text>
                            </View>
                            <ChevronIcon direction={ChevronIconDir.down} size={IconSize.BackButton}/>
                        </View>
                        <Text style={[$rowCenter, $textSmall, {
                            paddingHorizontal: spacing.md,
                            color: isArmed ? palette.orange : palette.green,
                        }]}>
                            {isArmed ? t('armed') : t('disarmed')}
                        </Text>
                    </View>
                    <Picker
                        ref={pickerRef}
                        style={$picker} selectedValue={selectedHubId}
                        onValueChange={(itemValue) => handleHubChange(itemValue)}>
                        {hubs.map((hub, index) => (
                            <Picker.Item style={hub.id === selectedHubId ? $selectedPicker : $pickerItem}
                                         key={hub.id}
                                         label={hub.name} value={hub.id}/>
                        ))}
                    </Picker>
                </TouchableOpacity>
                <View style={{paddingTop: 20, ...$screenPadding}}>
                    <SegmentedControl
                        onSelect={value => handleSelectSegment(value)}
                        selected={selectedSegment}
                        options={segmentOptions}/>
                </View>
            </View>
            <ScrollView>
                {list?.map((alert, index) => {
                    return <View key={index + 'a'}>
                        <View style={{alignSelf: 'center', paddingTop: spacing.md}}>
                            <Text style={[$textWhite, $rowCenter, $textBold]}>{t(getDaysAgoLabel(alert?.timestamp))}
                            </Text>
                        </View>
                        <ListItem containerStyle={$listItem} topDivider={false}>
                            {renderAlertIcon(alert)}
                            <ListItem.Content>
                                <View style={$rowCenter}>
                                    {alert.selectedHubId ? <Image source={ImagePng.HubBlack}
                                                                  style={$alertImage}/>
                                        : <Avatar disableUpload={true}
                                                  userUrl={alert.image}
                                                  style={$alertImage}
                                                  placeholderHeight={104}
                                                  placeholderWidth={104}/>}
                                    <View>
                                        <View
                                            style={$rowCenter}><Text style={$textWhite}>{moment(alert.timestamp).format('hh:mm A')}</Text></View>
                                        <View
                                            style={$rowCenter}><Text style={$textWhite}>{alert.eveQual + ' | ' + alert.msgText}</Text></View>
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
            </ScrollView>
        </Screen>
    )
}

const $image: ImageStyle = {
    height: responsiveSize(30),
    width: responsiveSize(30),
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

const $picker: TextStyle = {
    paddingHorizontal: 0,
    marginHorizontal: 0,
    marginVertical: 0,
    paddingVertical: 0,
    maxHeight: 54,
    opacity: 0,
    backgroundColor: 'red',
    color: palette.white,
    borderRadius: $borderRadius
};


const $selectedPicker: TextStyle = {
    ...$text,
    color: palette.white
}

const $pickerItem: TextStyle = {
    ...$text,
    color: palette.gray2
}
