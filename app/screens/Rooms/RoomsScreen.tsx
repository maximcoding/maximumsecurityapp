import React, {FC, useCallback, useEffect, useState} from "react";
import {
    Animated,
    FlatList,
    Image,
    ImageStyle,
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle
} from 'react-native';
import {IconSvg} from "../../components";
import {
    $columnCenter,
    $screenWithPadding,
    $textBold,
    $textCenter,
    $textSemiBold,
    $textSmallWhite,
    $textWhite
} from "../../shared/styles";
import {IconName, ImagePng} from "../../assets";
import {ChevronIcon, ChevronIconDir} from "../../components/Header/ChevronIcon";
import {useStore} from "../../store/app.store";
import {Screen} from "../../components/Screen/Screen";
import {fontSize, palette, spacing} from "../../theme";
import {useTranslation} from "react-i18next";
import {useHubName} from "../../hooks/useHubName";
import {responsiveSize} from "../../utils/responsive";
import {ConfirmModal} from "../../components/Modal/ConfirmModal";
import {PasswordInput} from "../../components/TextInput/PasswordInput";
import {cmdFullArm, cmdFullDisarm, cmdPartArm, cmdPartDisarm} from "../../services/commands";
import RoomImage from "./RoomImage.tsx";
import {DividerGradient} from "../../components/DividerGradient.tsx";
import {BatteryWidget} from "./BatteryWidget.tsx";
import {databaseRef, DBEventType, readFirebase, useApiService} from "../../services/api.service.ts";
import debounce from "../../utils/debounce.ts";
import {navigate} from "../../navigators";
import {HUB_SETTINGS_NAVIGATIONS} from "../HubSettings/HubSettingsScreen.tsx";
import {PicCodeMode} from "../UserDetails/AccessSettingsScreen/PinCodeScreen.tsx";

interface RoomsScreenProps {
}

enum ModalOperationType {
    arm,
    disarm,
    partArm,
    partDisarm
}


const WIDTH = 34;

const RoomsScreen: FC<RoomsScreenProps> = () => {

    const {
        selectedHubId,
        partitions,
        setError,
        error,
        loadPartitions,
        uid,
        isRoomsViewGrid,
        setIsRoomsViewGrid,
    } = useStore();
    const {checkUserCode} = useApiService();
    const [direction, setDirection] = useState(isRoomsViewGrid ? ChevronIconDir.down : ChevronIconDir.up);
    const [modalOperation, setModalOperation] = useState(null);
    const [pinCode, setPinCode] = useState(null);
    const [partitionId, setPartitionId] = useState(null);

    let countArmed = partitions?.filter(p => p.arm === 1)?.length;
    let maxArmed = partitions?.length;
    let minArmed = 0;

    const {hubName} = useHubName();
    const [armed, setArmed] = useState(false);
    const [disarmed, setDisarmed] = useState(false);
    const [partial, setPartial] = useState(countArmed !== minArmed && countArmed !== maxArmed);

    const {t} = useTranslation();
    const [loadingText, setLoadingText] = useState("");


    const onPressChevron = () => {
        const newDirection = direction === ChevronIconDir.down ? ChevronIconDir.up : ChevronIconDir.down;
        setIsRoomsViewGrid(newDirection === ChevronIconDir.down);
        setDirection(newDirection);
        // Animated.timing(animation, {
        //     toValue: 1,
        //     duration: 500,
        //     useNativeDriver: true,
        // }).start(() => {
        //     updateRoomsScreenState(!viewRoomsScreenGrid);
        //     setDirection(newDirection);
        //     animation.setValue(0);
        // });
    };


    const $iconStyle: ViewStyle = {
        alignSelf: 'center',
        alignItems: 'center',
        height: isRoomsViewGrid ? 120 : 64,
        width: isRoomsViewGrid ? 120 : 64,
        transform: [{scale: isRoomsViewGrid ? 1.2 : 0.6}],
        marginBottom: 10,
    };

    const $labelStyle: TextStyle = {
        opacity: Number(isRoomsViewGrid),
        ...$textSmallWhite,
        ...$textSemiBold,
    }

    const showPinCodeScreen = () => {
        // TODO: check if pin code is required
        navigate(HUB_SETTINGS_NAVIGATIONS.PinCode, {
            mode: PicCodeMode.enter,
            hubId: selectedHubId
        });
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
        disableUpload={true}
        isColumn={isRoomsViewGrid}
        selectedHubId={selectedHubId} partition={item}/>

    const $showWhenColumn = {
        opacity: Number(isRoomsViewGrid)
    }

    const $container: ViewStyle = {
        alignContent: 'center',
        flex: isRoomsViewGrid ? 1 : 0,
    };

    const $chevronContainer: ViewStyle = {
        flex: 1,
        paddingVertical: spacing.xxs,
    }
    const $chevronButton: ViewStyle = {
        borderRadius: 50,
        alignSelf: 'center',
        top: isRoomsViewGrid ? 20 : 5,
    };
    const $chevron: ViewStyle = {
        padding: spacing.md,
        bottom: isRoomsViewGrid ? 0 : spacing.xs,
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

    const listenArmedResponse = () => {
        const ref = databaseRef(`/devices/${selectedHubId}/reported/configs/sysParams/arm`);
        let onValueAdd = ref.on(DBEventType.value, snapshot => {
            const armed = Boolean(snapshot?.val());
            setArmed(armed);
            setDisarmed(!armed);

            return () => ref.off(DBEventType.value, onValueAdd);
        });
    }

    useEffect(() => {
        if (selectedHubId) {
            listenArmedResponse();
        }
    }, [selectedHubId]);

    const onModalOk = async () => {
        const onResponse = (res) => hideModal(res);
        try {
            switch (modalOperation) {
                case ModalOperationType.arm:
                    await cmdFullArm(selectedHubId, pinCode, uid, onResponse);
                    break;
                case ModalOperationType.disarm:
                    await cmdFullDisarm(selectedHubId, pinCode, uid, onResponse);
                    break;
                case ModalOperationType.partArm:
                    await cmdPartArm(selectedHubId, partitionId, pinCode, uid, onResponse);
                    break;
                case ModalOperationType.partDisarm:
                    await cmdPartDisarm(selectedHubId, partitionId, pinCode, uid, onResponse);
                    break;
            }
            setPinCode(null);
            setPinCodeValid(false);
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
        setPinCodeValid(false);
        setPartitionId(null);
    };

    const [pinCodeValid, setPinCodeValid] = useState(false);

    const call = async (value) => {
        setPinCode(value);
        if (value?.length === 4 && !isNaN(value)) {
            const res = await checkUserCode(selectedHubId, value);
            setPinCodeValid(res);
        }
    }
    const handlePinCode = async (value) => debounce(call(value), 300);

    if (!selectedHubId) {
        return <Screen style={{flex: 1, alignItems: 'center', alignContent: 'center', justifyContent: 'center'}}>
            <Image source={ImagePng.HubBlack} style={$imageLarge}/>
            <Text style={[$textBold, $textWhite]}>{t('No hub data')}</Text>
        </Screen>
    }

    if (!partitions.length) {
        return <View style={$columnCenter}>
            <Text style={[$textWhite, $textSemiBold]}>{!partitions.length ? 'No partitions' : ''}</Text>
        </View>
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
            <Animated.View style={[isRoomsViewGrid ? styles.gridContainer : styles.rowContainer, animatedStyle]}>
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
            {isRoomsViewGrid && <BatteryWidget/>}
            {!isRoomsViewGrid && <DividerGradient/>}
            <TouchableOpacity
                style={$chevronButton}
                onPress={onPressChevron}>
                <View style={$chevron}>
                    <ChevronIcon direction={direction} size={30} disabled={true}/>
                </View>
            </TouchableOpacity>
            <FlatList style={isRoomsViewGrid ? {} : styles.scroll}
                      key={isRoomsViewGrid ? 'v' : 'h'}
                      data={partitions}
                      horizontal={isRoomsViewGrid}
                      numColumns={!isRoomsViewGrid ? 2 : undefined}
                      renderItem={renderItem}
                      keyExtractor={item => item.id}
            />
        </View>
        <ConfirmModal isVisible={modalOperation !== null}
                      showClose={true}
                      title={'enterPinCode'}
                      leftText={null}
                      rightText={'ok'}
                      rightButtonStyle={styles.rightButtonStyle}
                      buttonsContainer={styles.buttonsContainer}
                      rightButtonTextStyle={styles.rightButtonTextStyle}
                      disableRightButton={!pinCodeValid}
                      onConfirm={onModalOk}
                      onDismiss={hideModal}>

            <View style={styles.enterPin}>
                <PasswordInput
                    inputStyle={styles.input}
                    keyboardType={'numeric'}
                    placeholderTextColor={palette.gray4}
                    placeholder={'pinCode'}
                    value={pinCode}
                    autoComplete={'off'}
                    setValue={handlePinCode}
                    error={''}/>
            </View>

        </ConfirmModal>

    </Screen>)

}

const $imageLarge: ImageStyle = {
    height: responsiveSize(110),
    width: responsiveSize(110),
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
        color: palette.black,
    },
    rightButtonStyle: {
        backgroundColor: palette.green,
    },
    buttonsContainer: {
        width: 200,
        alignSelf: 'center'
    },
    error: {
        flexDirection: 'row',
        textAlign: 'center',
        justifyContent: 'center',
        height: 20,
        color: palette.orange,
    },
    input: {
        color: palette.black,
        height: 50,
        width: 200,
        alignSelf: 'center'
    },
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
    }
})

export default React.memo(RoomsScreen);


