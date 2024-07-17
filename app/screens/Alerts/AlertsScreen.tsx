import React, {FC, useEffect, useState} from "react";
import {$listItem, $rowCenter, $textBold, $textSmallWhite, $textWhite} from "../../shared/styles";
import {Screen} from "../../components/Screen/Screen";
import {palette, spacing} from "../../theme";
import {ListItem} from "@rneui/base";
import {IconSvg} from "../../components";
import {IconName, ImagePng} from "../../assets";
import {DividerGradient} from "../../components/DividerGradient";
import {Image, ImageStyle, ScrollView, Text, TouchableOpacity, View} from "react-native";
import {ListItemSubtitle} from "../../components/ListItem/ListItemSubTitle";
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
import {navigate} from "../../navigators";
import {SCREENS} from "../index.ts";

export const AlertsScreen: FC<any> = ({route}) => {

    const {role} = useUserAcl();
    const {t} = useTranslation();
    const {getHubAlerts} = useApiService();
    const body = route?.params?.body;
    const {selectedHubId, uid, selectedHubName} = useStore();
    const [expanded, setExpanded] = useState(false);
    const iconColor = expanded ? palette.green : palette.gray1;
    const [isLoading, setIsLoading] = useState(false);
    const [alerts, setAlerts] = useState([]);
    const segments = [
        t('allActivity'),
        t('motion'),
        t('alarm')];

    const [selectedSegment, setSelectedSegment] = useState(segments[0])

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

    useEffect(() => {
        getHubAlerts(uid, selectedHubId).then(res => {
            if (res) {
                const flatted = flatMap(res);
                setAlerts(flatted)
                setIsLoading(true);
            }
        }).catch(err => console.log('getHubAlerts', err));
    }, [selectedHubId]);


    const handleOnPressHub = (hubId) => {
        // selectHub(hubId);
        // navigation.goBack();
        navigate(SCREENS.HubsModal);
    }

    if (!role) {
        return <Loader/>
    }
    if (role === UserRole.Technician) {
        return <Screen style={{
            flex: 1, alignItems: 'center',
            alignContent: 'center',
            justifyContent: 'center'
        }}>
            <Image source={ImagePng.HubBlack} style={$imageLarge}/>
            <Text style={[$textBold, $textWhite]}>{t('userNotSupported')}</Text>
        </Screen>
    }

    const handleSelectSegment = (value: string) => setSelectedSegment(value);

    return (<Screen style={{}}>
            <TouchableOpacity
                onPress={() => handleOnPressHub(selectedHubName)}
                style={{
                    paddingBottom: 20,
                    alignSelf: 'center',
                    flexDirection: 'row',
                    alignContent: 'center',
                    alignItems: 'center'
                }}>
                <Image source={ImagePng.HubBlack} style={$image}/>
                <Text style={[$textSmallWhite, {paddingHorizontal: spacing.xs}, $textBold]}>
                    {selectedHubName}
                </Text>
                <ChevronIcon direction={ChevronIconDir.down} size={IconSize.RoundButton}/>
            </TouchableOpacity>
            <View style={{paddingHorizontal: spacing.xl}}>
                <SegmentedControl onSelect={value => handleSelectSegment(value)}
                                  selected={selectedSegment}
                                  options={segments}/>
            </View>
            <ScrollView>
                {alerts?.map(alert => {
                    return <View key={alert?.timestamp}>
                        <View style={{
                            alignSelf: 'center',
                            paddingTop: spacing.md,
                        }}><Text style={[$textWhite, $rowCenter, $textBold]}>{t(getDaysAgoLabel(alert.timestamp))}
                        </Text>
                        </View>
                        <ListItem containerStyle={$listItem} topDivider={false}>
                            <IconSvg color={palette.orange} name={IconName.Ring}/>
                            <ListItem.Content>
                                <ListItem.Subtitle><ListItemSubtitle
                                    title={alert?.message}/></ListItem.Subtitle>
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


const $imageLarge: ImageStyle = {
    height: responsiveSize(110),
    width: responsiveSize(110),
}
