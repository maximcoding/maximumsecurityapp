import React, {useEffect, useState, useCallback, useMemo} from 'react';
import {View, Text, Dimensions, StyleSheet} from 'react-native';
import {IconSvg} from '../../components';
import {Loader} from '../../components/Loader';
import {palette} from '../../theme';
import {spacing} from '../../theme';
import {IconName} from '../../assets';
import {$borderRadius, $rowCenter, $textSmallWhite} from '../../shared/styles';
import {calculateBattery} from "../../utils/detector-utils";
import {useApiService} from "../../services/api.service";
import {useStore} from "../../store/app.store";

interface BatteryWidgetProps {}

export const BatteryWidget: React.FC<BatteryWidgetProps> = React.memo(() => {

    const {getHubsReported} = useApiService();
    const {uid, selectedHubId, setError} = useStore();

    const [battery, setBattery] = useState<{ charging: number, mVolt: number } | null>(null);
    const [batteryPercentage, setBatteryPercentage] = useState<number>(0);
    const [batteryIcon, setBatteryIcon] = useState<IconName | null>(null);

    // Memoize the calculated battery percentage
    const calculateAndSetBattery = useCallback(() => {
        if (battery) {
            const percentage = calculateBattery(battery.mVolt);
            setBatteryIcon(IconName['Battery' + percentage]);
            setBatteryPercentage(percentage);
        }
    }, [battery]);

    // Fetch battery information
    const getBattery = useCallback(() => {
        getHubsReported(selectedHubId)
            .then(res => setBattery(res.info?.battery))
            .catch(err => console.log('Error fetching battery:', err));
    }, [getHubsReported, selectedHubId]);

    // Initial battery fetch
    useEffect(() => {
        if (!battery) {
            getBattery();
        }
    }, [battery, getBattery]);

    // Calculate battery icon and percentage when battery state changes
    useEffect(() => {
        calculateAndSetBattery();
    }, [battery, calculateAndSetBattery]);

    // Handle battery charging animation and icon updates
    useEffect(() => {
        let timers: any[] = [];
        const animateCharging = (percentage: number) => {
            timers.push(setTimeout(() => {
                percentage += 10;
                const icon = IconName['Battery' + percentage];
                if (!!icon) {
                    setBatteryIcon(icon);
                }
                if (percentage <= batteryPercentage) {
                    animateCharging(percentage);
                } else {
                    animateCharging(0);
                    timers.forEach(timer => clearTimeout(timer));
                    getBattery();
                }
            }, 800));
        };

        if (battery?.charging) {
            animateCharging(0);
        } else if (batteryIcon) {
            setBatteryIcon(IconName['Battery' + batteryPercentage]);
        }

        // Cleanup timers on component unmount
        return () => {
            timers.forEach(timer => clearTimeout(timer));
        };
    }, [battery, batteryIcon, batteryPercentage, getBattery]);

    // Set error to null when selectedHubId changes
    useEffect(() => {
        setError(null);
    }, [selectedHubId, setError]);

    return (
        <View style={styles.container}>
            {!batteryIcon && <View style={{minHeight: 48, top: spacing.md}}><Loader /></View>}
            {batteryIcon && (
                <View style={styles.widget}>
                    <View style={$rowCenter}>
                        <IconSvg name={IconName.Temperature} fillColor={palette.transparent} />
                        <Text style={[$textSmallWhite]}>0</Text>
                    </View>
                    <View style={$rowCenter}>
                        <IconSvg name={IconName.Humidity} fillColor={palette.transparent} />
                        <Text style={[$textSmallWhite]}>0</Text>
                    </View>
                    <View style={styles.battery}>
                        <IconSvg style={{paddingTop: 5}} name={batteryIcon} fillColor={palette.transparent} />
                        <Text style={[$textSmallWhite, {paddingHorizontal: spacing.xxs}]}>
                            {batteryPercentage + '%'}
                        </Text>
                    </View>
                </View>
            )}
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        ...$rowCenter,
        alignSelf: 'center',
        top: spacing.lg,
    },
    widget: {
        ...$rowCenter,
        zIndex: 1,
        paddingVertical: spacing.xs,
        justifyContent: 'space-evenly',
        backgroundColor: palette.gray3,
        borderRadius: $borderRadius,
        width: Dimensions.get('window').width / 1.5,
    },
    battery: {
        ...$rowCenter,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
