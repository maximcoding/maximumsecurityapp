import {$buttonStyle, $transparentButtonStyle, Button, IconSvg, ScreenX} from "../../../components";
import {ImageStyle, StyleSheet, Text, TextInput, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {
    $accordionListItemIcon,
    $borderRadius, $bottomButton,
    $listItem,
    $screenPadding,
    $screenWithPadding, $scrollScreen, $textBold,
    $textGray, $textSemiBold,
    $textSmall, $textSmallWhite,
    $textWhite
} from "../../../shared/styles";
import {RouteProp} from "@react-navigation/native";
import {goBack, HubStackScreenList, navigate} from "../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {HomeStackParamList} from "../../../navigators/Home/HomeStack";
import React, {useEffect, useState} from "react";
import {SwitchRow} from "./components/shared/SwitchRow";
import {ZoneDelay} from "./components/ZoneDelay";
import {TextLabelBold} from "./components/shared/TextLabel";
import {$zoneFeaturesInput, $zoneFeaturesRow} from "./components/shared/styles";
import {useTranslation} from "react-i18next";
import {palette, spacing, typography} from "../../../theme";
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
import {useShabbatStatus} from "../../../hooks/useShabbatStatus.tsx";
import {CheckboxText} from "../../../components/CheckboxText.tsx";
import {ChevronIcon, ChevronIconDir} from "../../../components/Header/ChevronIcon.tsx";
import {isRTL} from "../../../i18n";
import {HUB_ADVANCED_SETTINGS_NAVIGATIONS} from "../../HubSettings/AdvancedSettings.tsx";
import {HeaderTitle} from "../../../components/Titles/HeaderTitle.tsx";
import {PageTitle} from "../../../components/Titles/PageTitle.tsx";
import {Divider} from "../../../components/Divider.tsx";
import {SectionTitle} from "../../../components/Titles/SectionTitle.tsx";
import {ListItemSubtitle} from "../../../components/ListItem/ListItemSubTitle.tsx";
import {IconSize} from "../../../theme/sizing.ts";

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

    const {zoneId} = route.params;
    const {selectedHubId, zones, setIsLoading} = useStore();
    const {updateZone} = useApiService();
    const {selectedZone, setSelectedZone, shabbatStatus, setZoneId, setShabbatStatus} = useShabbatStatus();
    const {t} = useTranslation();
    const [downloadUrl, setDownloadUrl] = useState('');
    const [expanded, setExpanded] = useState(true);

    const [firmwareVersion, setFirmwareVersion] = useState('v.1.1.5.2');
    const [deviceID, setDeviceID] = useState('106EAD23');

    const onRemoveDevice = () => {

    }
    useEffect(() => {
        if (zoneId && zones) {
            setSelectedZone(zones.find(zone => zone.id === zoneId));
            setZoneId(zoneId);
        }
    }, [zoneId, zones]);

    useEffect(() => {
        if (!selectedHubId || !selectedZone) {
            return;
        }
        setDownloadUrl(`images/devices/${selectedHubId}/${selectedZone?.name}`);
    }, [selectedHubId, selectedZone]);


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

    const renderFirstPage = () => {
        return <ScreenX preset={'scroll'} contentContainerStyle={styles.container}
                        safeAreaEdges={["top", "bottom"]}>

            <ListItem containerStyle={[$listItem, {paddingHorizontal: 0, paddingVertical: spacing.xs}]}>
                <SwitchRow labelText={'zoneEnable'}
                           showExclamation={true}
                           isEnabled={!selectedZone.disabled}
                           onValueChange={value => update({disabled: Number(!value)})}/>
            </ListItem>
            <Divider/>

            <ListItem containerStyle={[$listItem, {paddingHorizontal: 0, paddingVertical: spacing.xs}]}>
                <ZoneDelay enterDelaySeconds={selectedZone.enterDelay}
                           exitDelaySeconds={selectedZone.exitDelay}
                           onUpdate={update}
                />
            </ListItem>
            <Divider/>

            <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.sm}]}>
                {/*<IconSvg color={iconColor} name={IconName.UserMenu}/>*/}
                <ListItem.Content>
                    <View style={{flexDirection: 'row'}}>
                        <ListItem.Title><ListItemTitle title={'zoneType'}/></ListItem.Title>
                        <View style={{paddingHorizontal: spacing.xxl, top: 3}}>
                            <ImageSvg.Exclamation/>
                        </View>
                    </View>
                </ListItem.Content>
                <TouchableOpacity onPress={() => {
                }} style={{flexDirection: 'row'}}>
                    <ListItem.Title><ListItemValue value={t('instant')}/></ListItem.Title>
                </TouchableOpacity>
                <ChevronIcon direction={ChevronIconDir.down} size={24} disabled={true}/>
            </ListItem>
            <Divider/>

            <ListItem containerStyle={[$listItem, {paddingHorizontal: 0, paddingVertical: spacing.xs}]}>
                <SwitchRow labelText={'byPassEnabled'}
                           showExclamation={true}
                           isEnabled={!!selectedZone.userCanDisable}
                           onValueChange={value => update({userCanDisable: Number(value)})}/>
            </ListItem>
            <Divider/>

            <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.sm}]}>
                <ListItem.Content>
                    <ListItem.Title><ListItemTitle title={'autoBypass'}/></ListItem.Title>
                </ListItem.Content>
                <TouchableOpacity onPress={() => {
                }} style={{width: 260}}>
                    <ListItem.Title><ListItemValue value={t('cycles')}/></ListItem.Title>
                </TouchableOpacity>
            </ListItem>
            <Divider/>

            <ListItem containerStyle={[$listItem, {paddingHorizontal: 0, paddingVertical: spacing.xs}]}>
                <View style={{flex: 1}}>
                    <TextInput
                        value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                        style={$autoByPassInput}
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
            <Divider/>

            {/*<ListItem containerStyle={$row}>*/}
            {/*    <SwitchRow labelText={'24HoursZone'}*/}
            {/*               showExclamation={true}*/}
            {/*               isEnabled={!!selectedZone["24H"]}*/}
            {/*               onValueChange={value => update({["24H"]: Number(value)})}*/}
            {/*    />*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}


            {/*<ListItem containerStyle={$listItem}*/}
            {/*          onPress={() => navigate(SCREENS.ShabbatStatusModal, {zoneId: selectedZone?.id})}>*/}
            {/*    <IconSvg name={IconName.ShabbatStatus}/>*/}
            {/*    <ListItem.Content>*/}
            {/*        <ListItem.Title><ListItemTitle title={''} oneLine={true}/></ListItem.Title>*/}
            {/*    </ListItem.Content>*/}
            {/*    <ListItem.Title><ListItemValue numberOfLines={1} value={shabbatStatus ? t(shabbatStatus) : '--'}/></ListItem.Title>*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}
            {/*<View style={{flex: 1}}>*/}
            {/*    <View style={{flexDirection: 'row', alignItems: 'center'}}>*/}
            {/*        <CheckboxText*/}
            {/*            style={{paddingTop: spacing.xs, paddingRight: spacing.xxs}}*/}
            {/*            title={''}*/}
            {/*            onPress={() => {*/}
            {/*            }} checked={false}/>*/}
            {/*        <TextInput*/}
            {/*            value={''}*/}
            {/*            style={[$zoneFeaturesInput, {width: 55}]}*/}
            {/*            placeholder={'1-10'}*/}
            {/*            placeholderTextColor={palette.gray0}*/}
            {/*            keyboardType={'numeric'}*/}
            {/*            maxLength={2}*/}
            {/*            onChange={() => {*/}
            {/*            }}/>*/}
            {/*    </View>*/}
            {/*</View>*/}

            {/*<ListItem containerStyle={[$listItem, {paddingVertical: spacing.xxs}]}>*/}
            {/*    <SwitchRow labelText={'activateRelay'}*/}
            {/*               showExclamation={true}*/}
            {/*               isEnabled={!!selectedZone.relayActive}*/}
            {/*               onValueChange={value => update({relayActive: Number(value)})}*/}
            {/*    />*/}
            {/*</ListItem>*/}
            {/*<DividerGradient/>*/}
        </ScreenX>
    }

    if (!selectedZone) {
        return <Loader/>
    }

    return (<ScrollView style={{}}>
            <View>
                <CameraImage style={$imageStyle} placeholderStyle={$placeholderStyle} showCamera={true}
                             downloadUrl={downloadUrl}/>

                <View style={$zoneName}>
                    <TextLabelBold text={selectedZone?.name}/>
                    <View style={{paddingHorizontal: spacing.xs}}><ImageSvg.Tag/></View>
                </View>
            </View>
            {renderFirstPage()}
            <ListItem.Accordion style={$scrollList} isExpanded={false}>
                <ItemList selected={null} onSelect={() => {
                }} items={[]}/>
            </ListItem.Accordion>

            <View style={[$screenPadding]}>

                <SectionTitle title={'zoneResponses'} style={{paddingVertical: spacing.md}}/>
                <Divider/>

                <ListItem.Accordion containerStyle={[$listItem, {paddingHorizontal: 0}]}
                                    icon={<ChevronIcon direction={ChevronIconDir.down} size={IconSize.RoundButton}/>}
                                    content={<>
                                        <ListItem.Content>
                                            <ListItem.Title>
                                                <ListItemTitle
                                                    style={{...$textSemiBold, fontSize: typography.fontSize.normal}}
                                                    title={'advancedSettings'}/>
                                            </ListItem.Title>
                                        </ListItem.Content>
                                    </>
                                    }
                                    isExpanded={expanded}
                                    onPress={() => setExpanded(!expanded)}>
                    <Text style={[$textWhite, $textSemiBold]}>{t('adjustment')}</Text>
                    <ListItem containerStyle={[$listItem, {padding: 0}]}>
                        <SwitchRow labelText={'LED'}
                                   showExclamation={false}
                                   isEnabled={!!selectedZone.relayActive}
                                   onValueChange={value => update({relayActive: Number(value)})}
                        />
                    </ListItem>
                    <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.xs}]}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={'pirSensitivity'}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                            style={$advancedSettingsInput}
                            placeholder={'1-20'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={value => updateAutoByPass(value)}/>
                    </ListItem>

                    <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.xs}]}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={'numberPulsePir'}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                            style={$advancedSettingsInput}
                            placeholder={'0-3'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={value => updateAutoByPass(value)}/>
                    </ListItem>
                    <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.xs}]}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={'microwaveSensitivity'}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                            style={$advancedSettingsInput}
                            placeholder={'0-30'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={value => updateAutoByPass(value)}/>
                    </ListItem>
                    <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.xs}]}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={'microwavePulse'}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                            style={$advancedSettingsInput}
                            placeholder={'1-20'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={value => updateAutoByPass(value)}/>
                    </ListItem>
                    <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.xs}]}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={'antimaskSensitivity'}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                            style={$advancedSettingsInput}
                            placeholder={'0-10'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={value => updateAutoByPass(value)}/>
                    </ListItem>
                    <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.xs}]}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={'antimaskClass'}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                            style={$advancedSettingsInput}
                            placeholder={'0-10'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={value => updateAutoByPass(value)}/>
                    </ListItem>

                    <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.xs}]}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={'antimaskResponseTime'}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                            style={$advancedSettingsInput}
                            placeholder={'1-120'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={value => updateAutoByPass(value)}/>
                    </ListItem>

                    <ListItem containerStyle={[$listItem, {padding: 0, paddingBottom: spacing.xxs}]}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={'resetAntimask'}/></ListItem.Title>
                        </ListItem.Content>
                        <TouchableOpacity
                            style={{paddingVertical: spacing.sm, paddingHorizontal: spacing.xxs}}
                            onPress={() => {
                            }}>
                            <IconSvg color={palette.white} name={IconName.Reset}/>
                        </TouchableOpacity>
                    </ListItem>
                    <Divider/>

                    <ListItem containerStyle={[$listItem, {
                        padding: 0,
                        paddingVertical: spacing.md,
                        paddingBottom: spacing.xl
                    }]}>
                        <ListItem.Content>
                            <ListItem.Title><ListItemTitle title={'svTransmittTime'}/></ListItem.Title>
                        </ListItem.Content>
                        <TextInput
                            value={selectedZone.autoDisableCount ? selectedZone.autoDisableCount + '' : null}
                            style={$svTransmittTimeInput}
                            placeholder={'15-999'}
                            placeholderTextColor={palette.gray0}
                            keyboardType={'numeric'}
                            maxLength={2}
                            onChangeText={value => updateAutoByPass(value)}/>
                    </ListItem>

                </ListItem.Accordion>
            </View>

            <View style={$screenPadding}>
                <SectionTitle style={{}} title={'deviceParameters'}/>
                <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.xxxs}]}>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'firmwareVersion'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity onPress={() => {
                    }} style={{flexDirection: 'row'}}>
                        <ListItem.Title><ListItemValue value={firmwareVersion}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem>

                <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.xxxs}]}>
                    <ListItem.Content>
                        <ListItem.Title><ListItemTitle title={'deviceID'}/></ListItem.Title>
                    </ListItem.Content>
                    <TouchableOpacity onPress={() => {
                    }} style={{flexDirection: 'row'}}>
                        <ListItem.Title><ListItemValue value={deviceID}/></ListItem.Title>
                    </TouchableOpacity>
                </ListItem>
            </View>

            <View style={[{paddingVertical: spacing.xl, paddingBottom: 200}]}>
                <View style={$screenPadding}>
                    <Button style={$transparentButtonStyle}
                            textStyle={$textWhite}
                            title={'removeDevice'}
                            onPress={onRemoveDevice}/>
                </View>
            </View>
        </ScrollView>
    )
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

const $autoByPassInput: TextStyle[] = [$zoneFeaturesInput, {
    width: 60,
    // height: 44
}];


const $advancedSettingsInput: TextStyle[] = [$zoneFeaturesInput, {
    width: 75,
}];
const $svTransmittTimeInput: TextStyle[] = [$zoneFeaturesInput, {
    width: 90,
}];

const $row: ViewStyle[] = [$listItem, {
    paddingVertical: spacing.xs
}];
const $imageStyle: ImageStyle = {
    width: responsiveSize(210),
    height: responsiveSize(120),
    opacity: 0.3,
    borderRadius: 0,
};

const $zoneName: TextStyle[] = [$zoneFeaturesRow, {
    position: 'absolute',
    bottom: 0,
    left: 20
}];

const $placeholderStyle: TextStyle = {
    width: '100%',
    borderRadius:
        0,
    height:
        responsiveSize(80),
};

const $selectedPicker: TextStyle = {
    ...$textSmall,
    color: palette.white,
}

const $pickerItem: TextStyle = {
    ...$textSmall,
    color: palette.gray3,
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
