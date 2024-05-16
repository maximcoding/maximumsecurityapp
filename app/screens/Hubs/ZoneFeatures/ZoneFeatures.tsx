import {IconSvg, ScreenX} from "../../../components";
import {StyleSheet, Text, TextInput, TextStyle, View, ViewStyle} from "react-native";
import {
    $borderRadius,
    $listItem, $listItemTitle,
    $screenPadding,
    $screenWithPadding,
    $textGray,
    $textWhite
} from "../../../shared/styles";
import {RouteProp} from "@react-navigation/native";
import {goBack, HubStackScreenList} from "../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {HomeStackParamList} from "../../../navigators/Home/HomeStack";
import React, {useEffect, useState} from "react";
import {Divider} from "../../../components/Divider";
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
import {Picker} from "@react-native-picker/picker";
import {DividerGradient} from "../../../components/DividerGradient";
import {IconSize} from "../../../theme/sizing";
import RadioButtonList from "../../../components/RadioButtonList/RadioButtonList";


export enum ShabbatStatus {
    WorksNormally = 'worksNormally',
    DoesNotWorksSaturday = 'doesNotWorksSaturday',
    DoesNotWorkSystemIsDisarm = 'doesNotWorkSystemIsDisarm'
}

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

    const {zones, selectedHubId, uid} = useStore();
    const {zoneId} = route.params;

    const {t} = useTranslation();
    const {updateZone} = useApiService();
    const [selectedZone, setSelectedZone] = useState<Zone>();
    const [downloadUrl, setDownloadUrl] = useState('');
    const [shabbatStatus, setShabbatStatus] = useState();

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
        console.log('shabat value',value);
        setShabbatStatus(value);
    }

    if (!selectedZone) {
        return <Loader/>
    }

    return (
        <ScreenX preset={'auto'} safeAreaEdges={["top", "bottom"]}>
            <View>
                <CameraImage
                    style={{
                        width: responsiveSize(200),
                        height: responsiveSize(80),
                        borderRadius: 0,
                    }}
                    placeholderStyle={{
                        width: '100%',
                        borderRadius: 0,
                        height: responsiveSize(80),
                    }}
                    showCamera={true}
                    downloadUrl={downloadUrl}
                />

                <View style={[$zoneFeaturesRow, {position: 'absolute', bottom: 0, left: 10}]}>
                    <TextLabelBold text={selectedZone?.name}/>
                    <View style={{paddingHorizontal: spacing.xs}}><ImageSvg.Tag/></View>
                </View>
            </View>

            <View style={styles.container}>

                <SwitchRow labelText={'zoneEnable'}
                           showExclamation={true}
                           isEnabled={!selectedZone.disabled}
                           onValueChange={value => update({disabled: Number(!value)})}
                />
                <Divider/>

                <ZoneDelay enterDelaySeconds={selectedZone.enterDelay}
                           exitDelaySeconds={selectedZone.exitDelay}
                           onUpdate={update}
                />
                <Divider/>

                <SwitchRow labelText={'24HoursZone'}
                           showExclamation={true}
                           isEnabled={!!selectedZone["24H"]}
                           onValueChange={value => update({["24H"]: Number(value)})}
                />
                {/*<Divider/>*/}
                {/*<HomeStatus onAdd={() => {*/}
                {/*}}/>*/}
                <Divider/>

                <SwitchRow labelText={'byPassEnabled'}
                           showExclamation={true}
                           isEnabled={!!selectedZone.userCanDisable}
                           onValueChange={value => update({userCanDisable: Number(value)})}/>
                <Divider/>

                <View style={$zoneFeaturesRow}>
                    <TextLabelBold text={'autoBypass'}/>
                    <Text style={[$textWhite, {fontWeight: 'bold'}]}>: </Text>
                    <Text style={[$textGray]}>{t('cycles')}</Text>
                </View>
                <Divider/>

                <ListItem.Accordion style={$scrollList} isExpanded={false}>
                    <ItemList selected={null} onSelect={() => {
                    }} items={[]}/>
                </ListItem.Accordion>

                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <View style={{flex: 1}}>
                        <TextInput
                            value={selectedZone.autoDisableCount + ''}
                            style={[$zoneFeaturesInput, {width: 55}]}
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
                </View>
                <Divider/>

                {/*<View style={$zoneFeaturesRow}>*/}
                {/*  <TextLabelBold text={'testZone'}/>*/}
                {/*  <Text style={[$textWhite, {fontWeight: 'bold'}]}>: </Text>*/}
                {/*  <Text style={[$textGray]}>{t('days')}</Text>*/}
                {/*</View>*/}

                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <View style={{flex: 1}}>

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

                    </View>

                    {/*<SwitchRow labelText={''}*/}
                    {/*           showExclamation={false}*/}
                    {/*           isEnabled={zoneEnable}*/}
                    {/*           onValueChange={(value) => setZoneEnable(value)}/>*/}
                </View>
                <Divider/>

                <SwitchRow labelText={'activateRelay'}
                           showExclamation={true}
                           isEnabled={!!selectedZone.relayActive}
                           onValueChange={value => update({relayActive: Number(value)})}
                />
            </View>

            {/*<RadioButtonList options={[{key: ShabbatStatus.WorksNormally, text: ShabbatStatus.WorksNormally}]}/>*/}
            <ListItem containerStyle={$listItem} topDivider={false}>
                <IconSvg name={IconName.ShabbatStatus} size={IconSize.Input}/>
                <Text style={$listItemTitle}>{t('shabbat')}</Text>
                <Picker style={$picker} selectedValue={shabbatStatus}
                        onValueChange={handleShabbat}>
                    <Picker.Item
                        style={shabbatStatus === ShabbatStatus.WorksNormally ? $selectedPicker : $pickerItem}
                        label={t(ShabbatStatus.WorksNormally)}
                        value={ShabbatStatus.WorksNormally}/>
                    <Picker.Item
                        style={shabbatStatus === ShabbatStatus.DoesNotWorksSaturday ? $selectedPicker : $pickerItem}
                        label={t(ShabbatStatus.DoesNotWorksSaturday)}
                        value={ShabbatStatus.DoesNotWorksSaturday}/>
                    <Picker.Item
                        style={shabbatStatus === ShabbatStatus.DoesNotWorkSystemIsDisarm ? $selectedPicker : $pickerItem}
                        label={t(ShabbatStatus.DoesNotWorkSystemIsDisarm)}
                        value={ShabbatStatus.DoesNotWorkSystemIsDisarm}/>
                </Picker>
            </ListItem>
            <DividerGradient/>


            <Divider/>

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


const $selectedPicker: TextStyle = {
    color: palette.white
}

const $pickerItem: TextStyle = {
    color: palette.gray3
}

const $picker: TextStyle = {
    paddingHorizontal: 0,
    marginHorizontal: 0,
    marginVertical: 0,
    paddingVertical: 0,
    maxHeight: 54,
    width: 230,
    backgroundColor: palette.black,
    borderRadius: $borderRadius
};