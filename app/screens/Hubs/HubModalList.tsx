import {
    Image,
    ImageStyle,
    Text,
    View,
    TouchableOpacity,
    ScrollView, ViewStyle, TextStyle, Alert
} from "react-native";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {ScreenModal} from "../../components/Screen/ScreenModal";
import {IconSvg, TextInput} from "../../components";
import {IconName, ImagePng} from "../../assets";
import {responsiveSize} from "../../utils/responsive";
import {fontSize, palette} from "../../theme";
import {spacing} from "../../theme";
import {normalize} from "@rneui/themed";
import {useTranslation} from "react-i18next";
import {DividerGradient} from "../../components/DividerGradient";
import {IconSize} from "../../theme/sizing";
import {$rowCenter, $textBold, $textSmall, $textSmallWhite, $textWhite} from "../../shared/styles";
import {useStore} from "../../store/app.store";
import {goBack, navigate} from "../../navigators";
import {NAVIGATIONS} from "../index";
import {RedButton} from "../../components/Buttons/RedButton";
import {SearchItem} from "../../components/TextInput/SearchItem";
import {CameraImage} from "../../components/CameraImage";
import {useHubName} from "../../hooks/useHubName";
import {ConfirmModal} from "../../components/Modal/ConfirmModal";
import {HubUnit} from "../../store/devices.store";
import {useApiService} from "../../services/api.service.ts";
import {SystemParams} from "../../types/systemParams.ts";
import {ShabbatMode, ShabbatModeText} from "../HubSettings/ShabbatMode.tsx";
import {HUB_SETTINGS_NAVIGATIONS} from "../HubSettings/HubSettingsScreen.tsx";
import {showLast4Digits} from "../../utils";

export const HubModalList = ({navigation}) => {

    const {t} = useTranslation();
    const {hubName, setDeviceName} = useHubName();
    const hubNameRef = useRef(null);
    const {getSysParams} = useApiService();
    const {hubs, removeHubDevice, selectHub, selectedHubId, uid, updateHubName} = useStore();
    const [downloadUrl, setDownloadUrl] = useState('');
    const [list, setList] = useState<any>([]);
    const [isModalVisible, setModalVisible] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<HubUnit>();
    const [shabbatModeMap, setShabbatModeMap] = useState<{ [key: string]: string }>();
    const [selectedHubName, setSelectedHubName] = useState(hubName);
    const shabbatMap: { [key: string]: string } = {};
    const fetchShabbatModes = async () => {
        const promises = list.map(async (hub: HubUnit) => {
            const hubId = hub?.id;
            if (hubId) {
                const sysParams: SystemParams = await getSysParams(hubId);
                if (sysParams?.shabbat) {
                    const shabbatMode: ShabbatMode = sysParams?.shabbat.mode
                    shabbatMap[hubId] = ShabbatModeText[shabbatMode];
                }
            }
        });
        await Promise.all(promises);
        setShabbatModeMap(shabbatMap);
    };

    const hideConfirmModal = () => setModalVisible(false);

    const confirmRemove = async () => {
        removeHubDevice(itemToRemove?.id);
        hideConfirmModal();
    }

    const handleSearch = (value: string) => {
        if (!value) {
            return setList(hubs);
        }
        const trimmed = value?.trim();
        const filtered = hubs?.filter((hub) => {
            hub?.name?.includes(trimmed) || hub.id?.includes(trimmed)
        })
        setList(filtered);
    }

    const handleOnPressNewHub = () => navigate(NAVIGATIONS.AddHubStack)

    const handleOnPressHub = (hubId) => {
        selectHub(hubId);
        navigation.goBack();
    }

    const handleRemoveHub = (hub: HubUnit) => {
        setModalVisible(true);
        setItemToRemove(hub);
    }


    useEffect(() => {
        if (!hubName) {
            return;
        }
        setDownloadUrl(`images/devices/${selectedHubId}/${selectedHubId}`);
    }, [hubName]);

    useEffect(() => {
        if (hubs?.length) {
            setList(hubs);
        } else {
            goBack();
        }
    }, [hubs]);

    const changeHubName = async (value: string) => {
        let trimmed = value?.trim();
        setSelectedHubName(trimmed);
        try {
            await setDeviceName(uid, selectedHubId, trimmed);
        } catch (e) {
        }
        updateHubName(selectedHubId, trimmed)
        selectHub(selectedHubId);
    }


    useEffect(() => {
        if (list) {
            fetchShabbatModes().then().catch(e => Alert.alert(e.message));
        }
    }, [list]);

    const [isEditable, setIsEditable] = useState(false);

    const togglePencilClick = () => setIsEditable(!isEditable);


    return (<ScreenModal>

        <ConfirmModal isVisible={isModalVisible} title={'hubDeviceRemoval'}
                      onConfirm={confirmRemove}
                      onDismiss={hideConfirmModal}>

            <Text style={$areYouSureTextStyle}>{t('areYouSureYouWantToRemove')}
                <Text style={$removeItemStyle}> {selectedHubName || itemToRemove?.id}<Text> ? </Text></Text>
            </Text>

        </ConfirmModal>

        <View style={[$rowCenter, {paddingTop: spacing.md}]}>
            <View style={{paddingTop: spacing.xl, paddingBottom: spacing.md, paddingRight: spacing.md}}>
                <CameraImage downloadUrl={downloadUrl}/>
            </View>
            <View style={{flex: 1}}>
                <View style={[$rowCenter]}>
                    <TextInput editable={isEditable} onChange={value => changeHubName(value)}
                               value={selectedHubName}
                               shouldFocusInput={isEditable}
                               style={[$textWhite, {bottom: 6, width: 100}]}/>

                    <TouchableOpacity onPress={() => togglePencilClick()} style={{paddingHorizontal: 6, flex: 1}}>
                        <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleOnPressNewHub}
                        style={$rowCenter}>
                        <Text style={$newHubText}>{t('newHub')}</Text>
                        <IconSvg name={IconName.PlusSmall} color={palette.green}/>
                    </TouchableOpacity>
                </View>
                <SearchItem iconStyle={{display: 'none'}}
                            placeholderColor={palette.gray0}
                            onChange={handleSearch}/>
            </View>
        </View>
        <DividerGradient/>
        <ScrollView style={{flex: 1}}>
            {list?.map((obj: HubUnit) => (<View key={obj?.id} style={[{flex: 1}]}>
                <View style={[$rowCenter, {paddingVertical: spacing.md}]}>
                    <TouchableOpacity
                        onPress={() => handleOnPressHub(obj.id)}
                        style={[$rowCenter, {flexDirection: 'row', flex: 1}]}>
                        <Image source={ImagePng.HubBlack} style={$image}/>
                        <Text style={[$textSmallWhite, {paddingHorizontal: spacing.xs}, $textBold]}>
                            {obj?.name || '...' + showLast4Digits(obj.id)}
                        </Text>
                    </TouchableOpacity>
                    {/*{shabbatModeMap && <TouchableOpacity style={[$rowCenter, {flex: 1, paddingHorizontal: spacing.md}]}*/}
                    {/*                                     onPress={() => navigate(HUB_SETTINGS_NAVIGATIONS.ShabbatMode, {hubId: obj.id})}>*/}
                    {/*    <View style={{paddingHorizontal: spacing.xs}}>*/}
                    {/*        <IconSvg style={{right: 4}} name={IconName.Shabbat} size={IconSize.Button}/>*/}
                    {/*    </View>*/}
                    {/*    <Text style={$textWhite}>{t(shabbatModeMap[obj?.id])}</Text>*/}
                    {/*</TouchableOpacity>}*/}
                    <View style={[$rowCenter]}>
                        <View style={{paddingHorizontal: spacing.xs}}>
                            <IconSvg name={IconName.File} size={IconSize.Button}/>
                        </View>
                        <RedButton title={t('remove')} onPress={() => handleRemoveHub(obj)}/>
                    </View>
                </View>
                <DividerGradient/>
            </View>))}
        </ScrollView>
    </ScreenModal>)
}

const $newHubText: TextStyle = {
    fontSize: normalize(16),
    color: palette.white,
    padding: spacing.xs
};

const $searchInput: ViewStyle = {
    height: 30,
    paddingBottom: 15,
    borderRadius: 4,
    backgroundColor: palette.gray2
};

const $image: ImageStyle = {
    height: responsiveSize(30),
    width: responsiveSize(30),
}

const $removeItemStyle: TextStyle = {
    ...$textSmall,
    fontWeight: 'bold',
};

const $areYouSureTextStyle: TextStyle = {
    ...$textSmall,
    flex: 1,
    lineHeight: 20,
    justifyContent: 'center',
    paddingTop: spacing.xs,
    fontWeight: '500'
}
