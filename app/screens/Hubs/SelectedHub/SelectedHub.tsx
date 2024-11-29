import React, {FC, useCallback, useEffect, useState, useMemo} from "react";
import {Alert, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {HomeTabsParamList} from "../../../navigators/Home/HomeStack";
import {useStore} from "../../../store/app.store";
import {IconSvg} from "../../../components";
import {$background, $textWhite} from "../../../shared/styles";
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
import AsyncStorage from "@react-native-async-storage/async-storage";

interface SelectedHubScreenProps extends HomeTabsParamList {
    navigation: any;
    route?: any;
}

const USER_PROFILE_CACHE_KEY = 'userProfileCache';
const useUserProfile = (uid: string) => {
    const {getUser} = useApiService();
    const {setUserProfile} = useStore();

    useEffect(() => {
        const fetchUserProfile = async () => {
            if (!uid) return;

            const cacheKey = `${USER_PROFILE_CACHE_KEY}_${uid}`;

            try {
                // Try to get cached data
                const cachedData = await AsyncStorage.getItem(cacheKey);
                if (cachedData) {
                    const userProfile = JSON.parse(cachedData);
                    setUserProfile(userProfile);
                    console.log('Loaded user profile from cache', userProfile);
                } else {
                    // Fetch data from the API
                    const res = await getUser(uid);
                    if (res.role) {
                        console.log('Updating user profile', res);
                        setUserProfile(res);
                        // Cache the fetched data
                        await AsyncStorage.setItem(cacheKey, JSON.stringify(res));
                    }
                }
            } catch (err) {
                console.log('Error fetching or caching user profile:', err);
            }
        };

        fetchUserProfile();
    }, [uid, getUser, setUserProfile]);
};

export default useUserProfile;

export const SelectedHub: FC<SelectedHubScreenProps> = (props) => {
    const {loadPartitions, loadZones, selectedHubId, setScannedItems, setScannedQR, hubs, uid} = useStore();
    const {hubName} = useHubName();
    const {t} = useTranslation();

    useUserProfile(uid);

    const [showScanDeviceQR, setShowScanHubQR] = useState(false);
    const shouldAddHub = useMemo(() => !!selectedHubId, [selectedHubId]);

    useFocusEffect(
        useCallback(() => {
            setScannedItems(null);
            setScannedQR(null);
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
    }, [selectedHubId, loadZones, loadPartitions]);

    const handleOnHubAdd = useCallback(() => {
        if (selectedHubId && hubs?.length) {
            navigate(SCREENS.HubListModal);
        } else {
            navigate(NAVIGATIONS.AddHubStack);
        }
    }, [selectedHubId, hubs]);

    const handleAddDeviceUnit = useCallback(() => {
        const mode = PicCodeMode.set;
        const pinCodeParams: PinCodeScreenParams = {mode, hubId: ''};
        navigate(SCREENS.PinCode, pinCodeParams);
    }, []);

    return (
        <Screen style={$background}>
            <View style={styles.hubAndPlus}>
                <Text style={styles.hubName}>{t(hubName || 'registerHub')}</Text>
                <View style={styles.orangeIndicator}></View>
                <TouchableOpacity onPress={handleOnHubAdd}>
                    {shouldAddHub ? (
                        <View style={styles.plusButton}>
                            <IconSvg height={24} width={24} name={IconName.Plus} size={20} color={palette.green}/>
                        </View>
                    ) : (
                        <View style={styles.plusButton}>
                            <AnimatedGlowingShadow>
                                <IconSvg name={IconName.Plus} size={17} color={palette.green}/>
                            </AnimatedGlowingShadow>
                        </View>
                    )}
                </TouchableOpacity>
                {!selectedHubId && <AnimatedArrow style={{left: 315, top: 10}}/>}
            </View>
            {showScanDeviceQR ? <AddHubState/> : <HubTabs {...props} />}
        </Screen>
    );
};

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
