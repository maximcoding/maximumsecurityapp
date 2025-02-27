import React, {useState} from 'react';
import {Alert, Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {$listItem, $screenPadding, $textMiniWhite, $textSmallWhite, $textTinyWhite} from "../shared/styles";
import {spacing} from "../theme";
import {responsiveSize} from "../utils/responsive";
import {ListItemTitle} from "./ListItem/ListItemTitle";
import {ListItem} from "@rneui/base";
import {navigate} from "../navigators";
import {SCREENS} from "../screens";
import {ChevronIcon, ChevronIconDir} from "./Header/ChevronIcon";
import {getSirenImage} from "../utils/detector-utils";
import SwipeListItem from "./SwipeListItem.tsx";
import {useApiService} from "../services/api.service.ts";
import {useStore} from "../store/app.store.ts";
import {isRTL} from "../i18n";
import {RemoveButton} from "./Buttons/RemoveButton.tsx";
import {DividerGradient} from "./DividerGradient.tsx";
import {ConfirmRemoveModal} from "./Modal/ConfirmRemoveModal.tsx";
import {SirenWireless} from "../types/sirens.ts";
import {useTranslation} from "react-i18next";

export interface DeviceItemProps {
    item: SirenWireless;
    onPress: (event: any) => any;
}

export const SirenItem = ({item}: DeviceItemProps) => {

    const {t} = useTranslation();
    const [isModalVisible, setModalVisible] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<SirenWireless>();
    const {removeSiren} = useApiService();
    const {loadSirens, selectedHubId} = useStore();
    const handleSirenScreen = (sirenID: string) => navigate(SCREENS.SirenFeatures, {sirenID});

    const sirenImage = getSirenImage();
    const handleRemove = async (siren: SirenWireless) => {
        setModalVisible(!!siren.sirenID);
        setItemToRemove(siren);
    }
    const hideConfirmModal = () => setModalVisible(false);

    const confirmRemove = async () => {
        try {
            await removeSiren(selectedHubId, itemToRemove);
            await loadSirens();
        } catch (err) {
            Alert.alert("Could not remove zone from device", err?.message);
        }
        hideConfirmModal();
    };

    return (
        <SwipeListItem
            swipeContent={<RemoveButton onPress={() => handleRemove(item)}/>}>
            <ConfirmRemoveModal
                title={'deviceRemoval'}
                isVisible={isModalVisible}
                removeText={`${item?.sirenID}?`}
                onDismiss={hideConfirmModal}
                onConfirm={confirmRemove}
            />
            <TouchableOpacity key={item?.sirenID} onPress={() => handleSirenScreen(item?.sirenID)}>
                <ListItem containerStyle={[$listItem, {padding: 0, paddingVertical: spacing.xs}]}>
                    <Image source={sirenImage} style={styles.image}/>
                    <ListItem.Content style={{right: 10}}>
                        <ListItem.Title><ListItemTitle title={t('siren') + ' ' + item?.sirenID}/></ListItem.Title>
                        {/*<ListItem.Subtitle><ListItemSubtitle*/}
                        {/*    style={[$textTinyWhite]} title={''}/>*/}
                        {/*</ListItem.Subtitle>*/}
                        <View style={styles.icons}>
                        </View>
                    </ListItem.Content>
                    <View style={$screenPadding}>
                        <ChevronIcon direction={isRTL ? ChevronIconDir.left : ChevronIconDir.right} size={24}
                                     disabled={true}/>
                    </View>
                </ListItem>
                <DividerGradient styles={$screenPadding}/>
            </TouchableOpacity>
        </SwipeListItem>
    );
};

export default SirenItem;

const styles = StyleSheet.create({
    image: {
        height: responsiveSize(30),
        width: responsiveSize(35),
    },
    icons: {
        flexDirection: 'row',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
    },
    container: {}
});
