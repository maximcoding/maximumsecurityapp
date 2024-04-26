import {
    Image,
    ImageStyle,
    Text,
    View,
    TouchableOpacity,
    ScrollView, ViewStyle, TextStyle
} from "react-native";
import React, {useEffect, useState} from "react";
import {ScreenModal} from "../../components/Screen/ScreenModal";
import {IconSvg} from "../../components";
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
import {Spinner} from "../../components/Spinner";
import {RedButton} from "../../components/Buttons/RedButton";
import {SearchItem} from "../../components/TextInput/SearchItem";
import {CameraImage} from "../../components/CameraImage";
import {useHubName} from "../../hooks/useHubName";
import {ConfirmModal} from "../../components/Modal/ConfirmModal";
import {HubUnit} from "../../store/devices.store";
import {useApiService} from "../../services/api.service";

export const HubModalList = ({navigation}) => {

    const {t} = useTranslation();
    const hubName = useHubName();
    const {hubs, removeHubDevice, selectHub, selectedHubId} = useStore();
    const [downloadUrl, setDownloadUrl] = useState('');
    const [list, setList] = useState<any>([]);

    const [isModalVisible, setModalVisible] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<HubUnit>();

    const hideConfirmModal = () => setModalVisible(false);

    const confirmRemove = async () => {
        removeHubDevice(itemToRemove.id);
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


    return (<ScreenModal>

        <ConfirmModal isVisible={isModalVisible} title={'hubDeviceRemoval'}
                      onConfirm={confirmRemove}
                      onDismiss={hideConfirmModal}>

            <Text style={$areYouSureTextStyle}>{t('areYouSureYouWantToRemove')}
                <Text style={$removeItemStyle}> {itemToRemove?.id}<Text> ? </Text></Text>
            </Text>

        </ConfirmModal>

        <View style={[$rowCenter, {paddingTop: spacing.md}]}>
            <View style={{paddingTop: spacing.xl, paddingBottom: spacing.md, paddingRight: spacing.md}}>
                <CameraImage downloadUrl={downloadUrl}/>
            </View>
            <View style={{flex: 1}}>
                <View style={$rowCenter}>
                    <Text style={[$textWhite, {fontSize: fontSize.small, flex: 1}]}>{hubName}</Text>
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
            {list?.map((obj) => (
                <View key={obj?.id} style={[{flex: 1}]}>
                    <View style={[$rowCenter, {paddingVertical: spacing.md}]}>
                        <TouchableOpacity
                            onPress={() => handleOnPressHub(obj.id)}
                            style={[$rowCenter, {flexDirection: 'row', flex: 1}]}>
                            <Image source={ImagePng.HubBlack} style={$image}/>
                            <Text style={[$textSmallWhite, {paddingHorizontal: spacing.xs}, $textBold]}>
                                {obj?.name || obj.id}
                            </Text>
                        </TouchableOpacity>
                        <View style={$rowCenter}>
                            <View style={{paddingHorizontal: spacing.xs}}>
                                <IconSvg name={IconName.File} size={IconSize.Button}/>
                            </View>
                            <RedButton title={t('remove')} onPress={() => handleRemoveHub(obj)}/>
                        </View>
                    </View>
                </View>)
            )}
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
