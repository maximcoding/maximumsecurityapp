import React, {FC, useCallback, useEffect, useState} from "react";
import {
    Animated,
    Dimensions,
    FlatList,
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle
} from 'react-native';
import {IconSvg} from "../../components";
import {
    $borderRadius, $columnCenter, $flex1,
    $rowCenter,
    $screenWithPadding, $textBold,
    $textCenter, $textSemiBold, $textSmall,
    $textSmallWhite,
    $textWhite
} from "../../shared/styles";
import {IconName} from "../../assets";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon";
import {useStore} from "../../store/app.store";
import {Screen} from "../../components/Screen/Screen";
import {fontSize, palette, spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {useHubName} from "../../hooks/useHubName";
import {responsiveSize} from "../../utils/responsive";
import {ConfirmModal} from "../../components/Modal/ConfirmModal";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {fullArm, fullDisarm, partArm, partDisarm} from "../../services/commands";
import {useApiService} from "../../services/api.service";
import {calculateBattery} from "../../utils/detector-utils.ts";
import RoomImage from "./RoomImage.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {Divider} from "../../components/Divider.tsx";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {Loader} from "../../components/Loader.tsx";

interface RoomsScreenProps {
}

enum ModalOperationType {
    arm,
    disarm,
    partArm,
    partDisarm
}


const WIDTH = 34;

const DIRECTION_CACHE_KEY = 'directionState';

const RoomsScreen: FC<RoomsScreenProps> = () => {

    const {selectedHubId, partitions, isLoading, setError, error, updatePartition, loadPartitions, uid} = useStore();
    const [modalOperation, setModalOperation] = useState(null);
    const [pinCode, setPinCode] = useState(null);
    const [partitionId, setPartitionId] = useState(null);
    const {getArmedData} = useApiService();
    const {getHubsReported} = useApiService();
    let countArmed = partitions?.filter(p => p.arm === 1)?.length;
    let maxArmed = partitions?.length;
    let minArmed = 0;

    const {hubName} = useHubName();
    const [armed, setArmed] = useState(false);
    const [disarmed, setDisarmed] = useState(false);
    const [partial, setPartial] = useState(countArmed !== minArmed && countArmed !== maxArmed);

    const [isBatteryCharging, setIsBatteryCharging] = useState<number>();
    const [batteryPercentage, setBatteryPercentage] = useState<number>();
    const [batteryIcon, setBatteryIcon] = useState<IconName>(null);
    const [battery, setBattery] = useState<{ charging: number, mVolt: number }>();
    const {t} = useTranslation();
    const [loadingText, setLoadingText] = useState("");
    const [isColumn, setIsColumn] = useState<boolean>(true);

    const [direction, setDirection] = useState();

    useEffect(() => {
        const loadDirection = async () => {
            try {
                const cachedDirection = await AsyncStorage.getItem(DIRECTION_CACHE_KEY);
                if (cachedDirection) {
                    const dir = JSON.parse(cachedDirection);
                    setIsColumn(dir === ChevronIconDir.down);
                    setDirection(dir);
                }
            } catch (error) {
                console.log('Error loading direction from cache:', error);
            }
        };
        loadDirection();
    }, []);

    const onPressChevron = useCallback(() => {
        const newDirection = direction === ChevronIconDir.down ? ChevronIconDir.up : ChevronIconDir.down;
        const newIsColumn = !isColumn;

        setIsColumn(newIsColumn);
        setDirection(newDirection);

        AsyncStorage.setItem(DIRECTION_CACHE_KEY, JSON.stringify(newDirection))
            .catch(err => console.log('Error caching direction:', err));

        Animated.timing(animation, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start(() => {
            setIsColumn(!isColumn);
            setDirection(newDirection);
            animation.setValue(0);
        });
    }, [direction, isColumn, animation]);


    const $iconStyle: ViewStyle = {
        alignSelf: 'center',
        alignItems: 'center',
        height: isColumn ? 120 : 64,
        width: isColumn ? 120 : 64,
        transform: [{scale: isColumn ? 1.2 : 0.6}],
        marginBottom: 10,
    };

    const $labelStyle: TextStyle = {
        opacity: Number(isColumn),
        ...$textSmallWhite,
        ...$textSemiBold,
    }

    const onSwitch = (partitionId: string, arm: number) => {
        setPartitionId(partitionId);
        countArmed = partitions?.filter(p => p.arm === 1)?.length;
        maxArmed = partitions?.length;
        minArmed = 0;
        if (arm === 1) {
            setModalOperation(ModalOperationType.partArm);
            setLoadingText('arming');
        }
        if (arm === 0) {
            setModalOperation(ModalOperationType.partDisarm);
            setLoadingText('disarming');
        }
    }


    const renderItem = ({item}) => <RoomImage
        onSwitch={onSwitch}
        isColumn={isColumn}
        selectedHubId={selectedHubId} partition={item}/>

    const $showWhenColumn = {
        opacity: Number(isColumn)
    }

    const $container: ViewStyle = {
        alignContent: 'center',
        flex: isColumn ? 1 : 0,
    };

    const $chevronContainer: ViewStyle = {
        flex: 1,
        paddingVertical: spacing.xxs,
    }
    const $chevronButton: ViewStyle = {
        borderRadius: 50,
        alignSelf: 'center',
        top: isColumn ? 20 : 5,
    };
    const $chevron: ViewStyle = {
        padding: spacing.md,
        borderRadius: 100,
        alignSelf: 'center'
    };

    const handleDisarm = () => {
        setModalOperation(ModalOperationType.disarm);
    }

    const handleArm = async () => {
        setModalOperation(ModalOperationType.arm);
    }

    const handlePartial = () => {
    }

    const handleNight = () => {
    }

    const animation = useState(new Animated.Value(0))[0]; // Animation value for transition

    const animatedScale = animation.interpolate({
        inputRange: [1, 2],
        outputRange: [1, 1]
    });

    const animatedStyle = {
        opacity: animation.interpolate({
            inputRange: [0.5, 1.5],
            outputRange: [1, 1] // Fade to 0.5 opacity during switch
        }),
        transform: [{scale: animatedScale}]
    };


    const onModalOk = async () => {
        const onResponse = (res) => {
            hideModal(res);
        }
        try {
            switch (modalOperation) {
                case ModalOperationType.arm:
                    await fullArm(selectedHubId, pinCode, uid, onResponse);
                    break;
                case ModalOperationType.disarm:
                    await fullDisarm(selectedHubId, pinCode, uid, onResponse);
                    break;
                case ModalOperationType.partArm:
                    await partArm(selectedHubId, partitionId, pinCode, uid, onResponse);
                    break;
                case ModalOperationType.partDisarm:
                    await partDisarm(selectedHubId, partitionId, pinCode, uid, onResponse);
                    break;
            }
            setTimeout(() => {
                loadPartitions();
            }, 2000);
        } catch (err) {
            setError(err.code);
        }
    }

    const hideModal = (partitionId?: any) => {
        setModalOperation(null);
        setPinCode(null);
        setPartitionId(null);
    };

    const handlePinCode = (value) => setPinCode(value)

    const getBattery = () => getHubsReported(selectedHubId)
        .then(res => setBattery(res.info?.battery))
        .catch(err => console.log('renderBattery', err));

    if (!selectedHubId) {
        return <View style={$columnCenter}>
            <Text style={[$textWhite, $textSemiBold]}>{!partitions.length ? 'No hub data' : ''}</Text>
        </View>
    }

    if (!partitions.length) {
        return <View style={$columnCenter}>
            <Text style={[$textWhite, $textSemiBold]}>{!partitions.length ? 'No partitions' : ''}</Text>
        </View>
    }

    useEffect(() => {
        if (selectedHubId && !battery) {
            getBattery();
        }
        setError(null);
    }, [selectedHubId]);

    useEffect(() => {
        if (battery) {
            const percentage = calculateBattery(battery?.mVolt);
            setBatteryPercentage(percentage);
            if (!!battery.charging) {
                animateCharging(0);
            } else {
                setBatteryIcon(IconName['Battery' + percentage]);
            }
        }
    }, [battery]);

    let timers = [];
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
                timers?.forEach(timer => {
                    clearTimeout(timer);
                })
                getBattery();
            }
        }, 800));
    }


    return (<Screen
        loaderText={loadingText}
        style={$screenWithPadding}>
        <View style={$container}>
            <View style={styles.rowContainer}>
                <Text style={[styles.hubName]}>{t(hubName)}</Text>
                {/*<TouchableOpacity style={styles.pencil} onPress={() => {}}>*/}
                {/*    <IconSvg name={IconName.Pencil} size={IconSize.Button} fillColor={palette.gray0}/>*/}
                {/*</TouchableOpacity>*/}
            </View>
            <Animated.View style={[isColumn ? styles.gridContainer : styles.rowContainer, animatedStyle]}>
                <TouchableOpacity onPress={handleArm} style={$iconStyle}>
                    <View style={styles.icon}>
                        <IconSvg name={IconName.Arm} color={armed ? palette.orange : palette.disabled}/>
                    </View>
                    <Text style={$labelStyle}>{t('arm')}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleDisarm} style={$iconStyle}>
                    <View style={styles.icon}>
                        <IconSvg name={IconName.Disarm} color={disarmed ? palette.green : palette.disabled}/>
                    </View>
                    <Text style={$labelStyle}>{t('disarm')}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    disabled={true}
                    onPress={handlePartial}
                    style={$iconStyle}>
                    <View style={styles.icon}>
                        <IconSvg name={IconName.Partial} color={partial ? palette.green : palette.disabled}/>
                    </View>
                    <Text style={$labelStyle}>{t('partial')}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    disabled={true}
                    onPress={handleNight}
                    style={$iconStyle}>
                    <View style={styles.icon}>
                        <IconSvg name={IconName.Night}/>
                    </View>
                    <Text style={$labelStyle}>{t('night')}</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
        <View style={$chevronContainer}>
            {isColumn && <View style={{...$flex1, marginTop: spacing.md}}>
                {!batteryIcon && <Loader style={{top: 30}}/>}
                {batteryIcon && <View style={styles.widget}>
                    <View style={$rowCenter}>
                        <IconSvg name={IconName.Temperature} fillColor={palette.transparent}/>
                        <Text style={[$textSmallWhite]}>0</Text>
                    </View>
                    <View style={$rowCenter}>
                        <IconSvg
                            name={IconName.Humidity} fillColor={palette.transparent}/>
                        <Text style={[$textSmallWhite]}>0</Text>
                    </View>
                    <View style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'row'}}>
                        <IconSvg style={{paddingTop: 5}} name={batteryIcon} fillColor={palette.transparent}/>
                        <Text
                            style={[$textSmallWhite, {paddingHorizontal: spacing.xxs}]}>{batteryPercentage + '%'}</Text>
                    </View>
                </View>}
            </View>}
            {!isColumn && <DividerGradient/>}
            <TouchableOpacity
                style={$chevronButton}
                onPress={onPressChevron}>
                <View style={$chevron}>
                    <ChevronIcon direction={direction} size={30} disabled={true}/>
                </View>
            </TouchableOpacity>
            <FlatList style={isColumn ? {} : styles.scroll}
                      key={isColumn ? 'v' : 'h'}
                      data={partitions}
                      horizontal={isColumn}
                      numColumns={!isColumn ? 2 : undefined}
                      renderItem={renderItem}
                      keyExtractor={item => item.id}
            />
        </View>
        {error && <Text style={styles.error}>{t(error)}</Text>}
        <ConfirmModal isVisible={modalOperation !== null}
                      showClose={true}
                      title={'enterPinCode'}
                      leftText={null}
                      rightText={'ok'}
                      rightButtonStyle={styles.rightButtonStyle}
                      rightButtonTextStyle={styles.rightButtonTextStyle}
                      disableRightButton={!pinCode?.trim()}
                      onConfirm={onModalOk}
                      onDismiss={hideModal}>

            <View style={styles.enterPin}>
                <PasswordInput
                    keyboardType={'numeric'}
                    maxLength={4}
                    autoComplete={'password-new'}
                    inputStyle={styles.input}
                    placeholderTextColor={palette.gray4}
                    placeholder={'pinCode'}
                    value={pinCode}
                    setValue={handlePinCode}
                    error={''}/>
            </View>

        </ConfirmModal>

    </Screen>)
}

const styles = StyleSheet.create({
    icon: {
        width: responsiveSize(WIDTH),
        height: responsiveSize(WIDTH)
    },
    pencil: {paddingHorizontal: spacing.sm},
    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'nowrap',
    },
    gridContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignContent: 'center',
        flexWrap: 'wrap',
        alignSelf: 'center',
        marginVertical: spacing.md,
        width: 250,
    },
    rightButtonTextStyle: {
        color: palette.black
    },
    rightButtonStyle: {
        backgroundColor: palette.green
    },
    error: {
        flexDirection: 'row',
        textAlign: 'center',
        justifyContent: 'center',
        height: 20,
        color: palette.orange,
    },
    input: {color: palette.black, height: 50},
    enterPin: {width: '80%', alignSelf: 'center'},
    scroll: {
        alignSelf: 'center',
        height: '100%',
        flexWrap: "wrap"
    },
    hubName: {
        ...$textWhite,
        ...$textCenter,
        ...$textBold,
        fontSize: fontSize.large
    },
    widget: {
        zIndex: 1,
        paddingVertical: spacing.xs,
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        backgroundColor: palette.gray3,
        borderRadius: $borderRadius,
        alignSelf: 'center',
        width: Dimensions.get('window').width / 1.5,
    }
})

export default React.memo(RoomsScreen);
