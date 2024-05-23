import {IconSvg, ScreenX} from "../../../components";
import {ImageStyle, StyleSheet, TextInput, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {$borderRadius, $listItem, $screenWithPadding} from "../../../shared/styles";
import {RouteProp} from "@react-navigation/native";
import {HubStackScreenList, navigate} from "../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {HomeStackParamList} from "../../../navigators/Home/HomeStack";
import React, {useEffect, useState} from "react";
import {SwitchRow} from "./components/shared/SwitchRow";
import {ZoneDelay} from "./components/ZoneDelay";
import {TextLabelBold} from "./components/shared/TextLabel";
import {$zoneFeaturesInput, $zoneFeaturesRow} from "./components/shared/styles";
import {useTranslation} from "react-i18next";
import {palette, spacing} from "../../../theme";
import {useStore} from "../../../store/app.store";
import {Zone} from "../../../types/zone";
import {CameraImage} from "../../../components/CameraImage";
import {responsiveSize} from "../../../utils/responsive";
import {Loader} from "../../../components/Loader";
import {useApiService} from "../../../services/api.service";
import {IconName, ImageSvg} from "../../../assets";
import {ItemList} from "../../../components/ItemList";
import {ListItem} from "@rneui/base";
import {DividerGradient} from "../../../components/DividerGradient";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import {ListItemValue} from "../../../components/ListItem/ListItemValue";

import {ScrollView} from 'react-native-gesture-handler';
import {SCREENS} from "../../index";
import {SystemParams} from "../../../types/systemParams";
import {ShabbatStatusEnum} from "./ShabbatStatusModal";

export interface ZoneFeaturesPropsParams {
    zoneId: string;
}

interface ZoneFeaturesPropsRoute extends RouteProp<HomeStackParamList, any> {
    params: ZoneFeaturesPropsParams | any
}

export interface ZoneFeaturesProps {
    navigation: NativeStackNavigationProp<HubStackScreenList, any>,
    route: ZoneFeaturesPropsRoute;
}

export const ZoneFeatures = ({navigation, route}: ZoneFeaturesProps) => {

    const {zones, selectedHubId, uid, getHubDevice, isLoading, setIsLoading} = useStore();
    const {zoneId} = route.params;

    const {t} = useTranslation();
    const {updateZone, getSysParams} = useApiService();
    const [selectedZone, setSelectedZone] = useState<Zone>();
    const [downloadUrl, setDownloadUrl] = useState('');
    const [shabbatStatus, setShabbatStatus] = useState<ShabbatStatusEnum>();

    const getShabatStatus = async () => {
        setIsLoading(true);
        const sysParams: SystemParams = await getSysParams(selectedHubId);
        if (sysParams.shabbat?.fullSleepZones?.includes(zoneId)) {
            setShabbatStatus(ShabbatStatusEnum.DoesNotWorksSaturday);
        } else if (sysParams.shabbat?.partialSleepZones?.includes(selectedZone.id)) {
            setShabbatStatus(ShabbatStatusEnum.WorksNormally);
        } else {
            setShabbatStatus(ShabbatStatusEnum.DoesNotWorkSystemIsDisarm);
        }
        setIsLoading(false);
    }

    useEffect(() => {
        if (zoneId) {
            getShabatStatus();
        }
    }, [selectedHubId]);

    useEffect(() => {
        if (!selectedHubId || !selectedZone) {
            return;
        }
        setDownloadUrl(`images/devices/${selectedHubId}/${selectedZone?.name}`);
    }, [selectedHubId, selectedZone]);


    useEffect(() => {
        const zone = zones.find(zone => zone.id === zoneId);
        if (zone) {
            setSelectedZone(zone);
        }
    }, [zoneId, zones]);

    const updateAutoByPass = (value) => {
        const number = Number(value);
        const val = !isNaN(number) ? number : 0;
        if (val >= 0 && val <= 10) {
            update({autoDisableCount: val});
        }
    }

    const update = async (part: Partial<Zone>) => {
        const zone = {...selectedZone, ...part};
        setSelectedZone(zone);
        await updateZone(selectedHubId, zone);
    }

    const handleShabbat = (value, index) => {
        setShabbatStatus(value);
    }

    if (!selectedZone) {
        return <Loader/>
    }

    return (<ScreenX preset={'auto'} safeAreaEdges={["top", "bottom"]}>
        <ScrollView style={{paddingTop: spacing.xxs}}>
            <View>
                <CameraImage style={$imageStyle} placeholderStyle={$placeholderStyle} showCamera={true}
                             downloadUrl={downloadUrl}/>

                <View style={$zoneName}>
                    <TextLabelBold text={selectedZone?.name}/>
                    <View style={{paddingHorizontal: spacing.xs}}><ImageSvg.Tag/></View>
                </View>
            </View>
            <ListItem containerStyle={$row}>
                <SwitchRow labelText={'zoneEnable'}
                           showExclamation={true}
                           isEnabled={!selectedZone.disabled}
                           onValueChange={value => update({disabled: Number(!value)})}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={$listItem}>
                <IconSvg name={IconName.ShabbatStatus}/>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'shabbatStatus'}/></ListItem.Title>
                </ListItem.Content>
                <TouchableOpacity onPress={() => navigate(SCREENS.ShabbatStatusModal, {zoneId: selectedZone?.id})}>
                    <ListItem.Title><ListItemValue value={t(shabbatStatus)}/></ListItem.Title>
                </TouchableOpacity>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={$row}>
                <ZoneDelay enterDelaySeconds={selectedZone.enterDelay}
                           exitDelaySeconds={selectedZone.exitDelay}
                           onUpdate={update}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={$row}>
                <SwitchRow labelText={'24HoursZone'}
                           showExclamation={true}
                           isEnabled={!!selectedZone["24H"]}
                           onValueChange={value => update({["24H"]: Number(value)})}
                />
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={$row}>
                <SwitchRow labelText={'byPassEnabled'}
                           showExclamation={true}
                           isEnabled={!!selectedZone.userCanDisable}
                           onValueChange={value => update({userCanDisable: Number(value)})}/>
            </ListItem>
            <DividerGradient/>

            <ListItem containerStyle={$listItem}>
                {/*<IconSvg color={iconColor} name={IconName.Settings}/>*/}
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'autoBypass'}/></ListItem.Title>
                </ListItem.Content>
                <TouchableOpacity onPress={() => {
                }}>
                    <ListItem.Title><ListItemValue value={t('cycles')}/></ListItem.Title>
                </TouchableOpacity>
            </ListItem>
            <DividerGradient/>

            <ListItem.Accordion style={$scrollList} isExpanded={false}>
                <ItemList selected={null} onSelect={() => {
                }} items={[]}/>
            </ListItem.Accordion>
            <ListItem containerStyle={$row}>
                <View style={{flex: 1}}>
                    <TextInput
                        value={selectedZone.autoDisableCount + ''}
                        style={$autoByPass}
                        placeholder={'1-10'}
                        placeholderTextColor={palette.gray0}
                        keyboardType={'numeric'}
                        maxLength={2}
                        onChangeText={value => updateAutoByPass(value)}/>
                </View>
                <SwitchRow labelText={''}
                           showExclamation={false}
                           isEnabled={selectedZone.autoDisableCount > 0}
                           onValueChange={value => updateAutoByPass(value)}/>
            </ListItem>
            <DividerGradient/>

            {/*<View style={$zoneFeaturesRow}>*/}
            {/*    <TextLabelBold text={'testZone'}/>*/}
            {/*    <Text style={[$textWhite, {fontWeight: 'bold'}]}>: </Text>*/}
            {/*    <Text style={[$textGray]}>{t('days')}</Text>*/}
            {/*</View>*/}

            {/*<View style={{flexDirection: 'row', alignItems: 'center'}}>*/}
            {/*<View style={{flex: 1}}>*/}
            {/*<View style={{flexDirection: 'row', alignItems: 'center'}}>*/}
            {/*  <CheckboxText*/}
            {/*    style={{paddingTop: spacing.xs, paddingRight: spacing.xxs}}*/}
            {/*    title={''}*/}
            {/*    onPress={() => {*/}
            {/*    }} checked={false}/>*/}
            {/*  <TextInput*/}
            {/*    value={''}*/}
            {/*    style={[$zoneFeaturesInput, {width: 55}]}*/}
            {/*    placeholder={'1-10'}*/}
            {/*    placeholderTextColor={palette.gray0}*/}
            {/*    keyboardType={'numeric'}*/}
            {/*    maxLength={2}*/}
            {/*    onChange={() => {*/}
            {/*    }}/>*/}
            {/*</View>*/}

            {/*</View>*/}

            {/*<SwitchRow labelText={''}*/}
            {/*           showExclamation={false}*/}
            {/*           isEnabled={zoneEnable}*/}
            {/*           onValueChange={(value) => setZoneEnable(value)}/>*/}
            {/*</View>*/}

            <ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>
                <SwitchRow labelText={'activateRelay'}
                           showExclamation={true}
                           isEnabled={!!selectedZone.relayActive}
                           onValueChange={value => update({relayActive: Number(value)})}
                />
            </ListItem>
            <DividerGradient/>
        </ScrollView>
    </ScreenX>)
}

const $scrollList: ViewStyle = {
    display: 'none'
}
const styles = StyleSheet.create({
    container: {
        ...$screenWithPadding,
        flex: 1,
    }
})

const $autoByPass: TextStyle[] = [$zoneFeaturesInput, {width: 55}];

const $row: ViewStyle[] = [$listItem, {paddingVertical: spacing.xxs}];
const $imageStyle: ImageStyle = {
    width: responsiveSize(210),
    height: responsiveSize(120),
    opacity: 0.3,
    borderRadius: 0,
};

const $zoneName: TextStyle[] = [$zoneFeaturesRow, {position: 'absolute', bottom: 0, left: 20}];

const $placeholderStyle: TextStyle = {
    width: '100%',
    borderRadius: 0,
    height: responsiveSize(80),
};

const $selectedPicker: TextStyle = {
    color: palette.white,
    backgroundColor: palette.black,

}

const $pickerItem: TextStyle = {
    color: palette.gray3,
    backgroundColor: palette.black,
}

const $picker: TextStyle = {
    paddingHorizontal: 0,
    marginHorizontal: 0,
    marginVertical: 0,
    paddingVertical: 0,
    maxHeight: 54,
    width: 280,
    backgroundColor: palette.black,
    borderRadius: $borderRadius
};