import React, {FC, useCallback, useEffect, useState} from "react";
import {HomeTabsParamList} from "../../../navigators/Home/HomeStack";
import {Alert, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {useStore} from "../../../store/app.store";
import {IconSvg} from "../../../components";
import {
    $background,
    $textWhite
} from "../../../shared/styles";
import {fontSize, palette, spacing} from "../../../theme";
import {useTranslation} from "react-i18next";
import {IconName} from "../../../assets";
import {AnimatedGlowingShadow} from "../../../components/Animated/AnimatedGlowingShadow";
import AnimatedArrow from "../../../components/Animated/AnimatedArrow";
import {navigate} from "../../../navigators";
import {NAVIGATIONS, SCREENS} from "../../index";
import {HubTabs} from "./HubTabs/HubTabs";
import {Screen} from "../../../components/Screen/Screen";
import {AddHubState} from "./HubTabs/AllDevices/AddHubState";
import {useFocusEffect} from "@react-navigation/native";
import {useApiService} from "../../../services/api.service";
import {PicCodeMode, PinCodeScreenParams} from "../../UserDetails/AccessSettingsScreen/PinCodeScreen.tsx";
import {useHubName} from "../../../hooks/useHubName.tsx";

interface SelectedHubScreenProps extends HomeTabsParamList {
    navigation: any;
    route?: any;
}

export const SelectedHub: FC<SelectedHubScreenProps> = function SelectedHubScreen(props: SelectedHubScreenProps) {

    const {
        loadPartitions,
        loadZones,
        selectedHubId,
        setScannedItems,
        setScannedQR,
        hubs,
        userProfile,
        setUserProfile,
        uid
    } = useStore();

    const {hubName} = useHubName();
    const {getUser} = useApiService();


    useEffect(() => {
        if (uid) {
            getUser(uid).then(res => {
                if (res.role) {
                    console.log('updating user profile', res);
                    setUserProfile(res)
                }
            }).catch(err => console.log('getUser', err));
        }
    }, [uid]);

    const {t} = useTranslation();
    const [shouldAddHub] = useState(selectedHubId);
    const [showScanDeviceQR, setShowScanHubQR] = useState(false);

    const handleOnHubAdd = () => {
        if (selectedHubId && hubs?.length) {
            navigate(SCREENS.HubsModal);
        } else {
            navigate(NAVIGATIONS.AddHubStack);
        }
    }
    // TODO  In Case lock screen view
    const handleAddDeviceUnit = () => {
        const mode = PicCodeMode.set;
        const pinCodeParams: PinCodeScreenParams = {
            mode,
            hubId: ''
        };
        navigate(SCREENS.PinCode, pinCodeParams);
    };

    useFocusEffect(
        useCallback(() => {
            setScannedItems(null);
            setScannedQR(null);
            return () => {
            }
        }, [hubs, selectedHubId])
    );

    useEffect(() => {
        setShowScanHubQR(hubs?.length === 0);
    }, [hubs]);


    useEffect(() => {
        if (selectedHubId) {
            loadZones();
            loadPartitions();
        }
    }, [selectedHubId]);


    return (
        <Screen style={$background}>
            <View style={styles.hubAndPlus}>
                <Text style={styles.hubName}>{t(hubName || 'registerHub')}</Text>
                <View style={styles.orangeIndicator}></View>

                {<TouchableOpacity onPress={handleOnHubAdd}>
                    {shouldAddHub && <View style={styles.plusButton}>
                        <IconSvg
                            height={24}
                            width={24}
                            name={IconName.Plus} size={20} color={palette.green}/>
                    </View>}
                    {!shouldAddHub && <View style={styles.plusButton}>
                        <AnimatedGlowingShadow>
                            <IconSvg name={IconName.Plus} size={17} color={palette.green}/>
                        </AnimatedGlowingShadow>
                    </View>}
                </TouchableOpacity>}
                {!selectedHubId && <AnimatedArrow style={{left: 315, top: 10}}/>}
            </View>
            {showScanDeviceQR && <AddHubState/>}
            {!showScanDeviceQR && <HubTabs {...props}/>}
        </Screen>
    );

}

const styles = StyleSheet.create({
    orangeIndicator: {
        bottom: 8,
        left: 2,
        backgroundColor: palette.orange,
        width: 8,
        height: 8,
        borderRadius: 50
    },
    hubAndPlus: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: spacing.sm,
    },
    plusButton: {
        marginLeft: spacing.xs,
    },
    hubName: {
        ...$textWhite,
        marginRight: spacing.xs,
        fontSize: fontSize.large,
        fontWeight: '400'
    }
});

