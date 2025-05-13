import React, {FC, useEffect, useLayoutEffect, useState} from "react"
import {SCREENS} from "../../index";
import {Button, ScreenX, TextInput} from "../../../components";
import {$row, $screenWithPadding, $textCenter, $textSmallWhite, $textWhite} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {fontSize, palette, spacing} from "../../../theme";
import {RouteProp, useIsFocused, useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {onNavigationLeave} from "../../../hooks/onNavigationLeave";
import {normalize} from "@rneui/themed";
import useKeyboardListener from "../../../hooks/useKeyboardListener";
import {AddDeviceStackList, AddDeviceStackScreenProps} from "../../../navigators/Home/AddDeviceStack";
import {ScanScreen} from "../../../components/Screen/ScanScreen";
import {ChevronIcon, ChevronIconDir} from "../../../components/Header/ChevronIcon";
import {navigate} from "../../../navigators";
import {useDetectorValidator} from "../../../hooks/useDetectorValidator";
import {Zone} from "../../../types/zone";
import {SystemParamPartition} from "../../../types/systemParams";
import {useStore} from "../../../store/app.store";
import {Loader} from "../../../components/Loader";
import {ErrorMessage, ValidationMessage} from "../../../types/error";
import {PageIndicator} from "react-native-page-indicator";
import {$indicatorStyle} from "../../../components/PagesView/PagesView.tsx";
import {dontShowAgainKey, cacheStorage} from "../../../storage.ts";
import {cmdZoneLearnStop} from "../../../services/commands.ts";

export interface ScanDeviceSNRouteParams {
    code?: string;
}

interface ScanDeviceSNRoute extends RouteProp<AddDeviceStackList, SCREENS.ScanDetectorSN> {
    params?: ScanDeviceSNRouteParams | any
}

interface ScanDeviceSNScreenProps extends AddDeviceStackScreenProps<SCREENS.ScanDetectorSN> {
    navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.ScanDetectorSN>,
    route: ScanDeviceSNRoute;
    onContinue: (zone: Zone, partition: SystemParamPartition) => void;
}

export const ScanDetectorSN: FC<ScanDeviceSNScreenProps> = (props?: ScanDeviceSNScreenProps) => {

    const {t} = useTranslation();

    const {scannedItems, setScannedItems, resetScannedProducts} = useStore();
    const {isKeyboardOpen} = useKeyboardListener();
    const [serialNumber, setSerialNumber] = useState<string>(null);
    const [isEditable] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const {
        maxLength,
        validateAndSave,
        validateValue,
        inputValid,
        validate,
        setError,
        error,
    } = useDetectorValidator();

    const {uid, selectedHubId, loadZones} = useStore();


    const onSuccess = (zone, partition) => {
        const {onContinue} = props;
        onContinue && onContinue(zone, partition);
    }

    const saveEntered = async () => {
        const isValid = await validate(serialNumber);
        if (isValid) {
            setIsLoading(true);
            validateAndSave(serialNumber, null)
                .then((result: { data: any, isValid: boolean }) => {
                    if (result.isValid) {
                        setIsLoading(false);
                        navigate(SCREENS.AddDetectorSuccess, result.data);
                    }
                }).catch(err => {
                setError(ErrorMessage.CouldNotSaveSN);
            });
        }
    };

    const saveAutoScanned = async () => {
        try {
            setIsLoading(true);
            // 1. Validate all in parallel
            const validations = await Promise.all(scannedItems.map(async (item) => {
                    const isValid = await validate(item);
                    return isValid ? item : null;
                })
            );
            // 2. Filter only valid items
            const validItems = validations.filter(Boolean);
            if (validItems.length === 0) {
                setIsLoading(false);
                return;
            }
            // 3. Save all valid items in parallel
            const saves = [];
            for (const item of validItems) {
                const result = await validateAndSave(item);
                saves.push(result);
            }
            const successful = saves.filter(r => r?.data);
            if (successful.length > 0) {
                navigate(SCREENS.AddDetectorSuccess, successful[0].data);
            }
            setIsLoading(false);
        } catch (err) {
            console.error('Bulk save failed', err);
            setIsLoading(false);
        }
    };


    const handleScan = (value: string) => {
        setTimeout(() => {
            handleSerialNumChange(value);
        }, 200);
        let products = scannedItems;
        if (!products) {
            products = [];
        }
        if (products?.includes(value)) {
            setError(ValidationMessage.SerialNumberAlreadyScanned);
            return;
        }
        setScannedItems(products?.length ? products.concat(value) : [value]);
    }

    const handleSerialNumChange = async (val: string) => {
        setError(null);
        const value = val?.trim();
        validateValue(value);
        setSerialNumber(value);
    }

    const handleOtherOptionsPress = async () => {
        const showed = await cacheStorage.getString(dontShowAgainKey)
        if (showed) {
            navigate(SCREENS.PressTamperScreen);
        } else {
            navigate(SCREENS.InstructionsAddBattery)
        }

    }

    const handleFinish = async () => {
        if (scannedItems?.length) {
            if (inputValid) {
                await saveAutoScanned();
            }
        } else {
            if (serialNumber) {
                await saveEntered();
            } else {
                navigate(SCREENS.AllProducts);
            }
        }
        resetScannedProducts();
    };

    const handleContinue = async () => {
        //TODO TBD
    }

    const reset = () => {
        setSerialNumber('');
        setError(null)
    }

    onNavigationLeave(() => reset());

    useEffect(() => {
        setIsLoading(false);
    }, [error]);


    return (
        <ScreenX
            style={$screenWithPadding}
            preset={'scroll'}
            contentContainerStyle={{flex: 1, paddingTop: 50}}
            safeAreaEdges={["top", "bottom"]}>
            <ScanScreen headerTitle={'pleaseAddYourDevice'}
                        showScanner={!isKeyboardOpen}
                        counter={scannedItems?.length}
                        onScan={(value) => handleScan(value)}>
                {!isKeyboardOpen && <Text style={$orText}>{t('or')}</Text>}
                <View style={$inputs}>
                    <TextInput
                        clearButtonMode={"always"}
                        style={$textSmallWhite}
                        letterSpacing={1}
                        autoCorrect={false}
                        maxLength={9}
                        editable={isEditable}
                        selectTextOnFocus={false}
                        value={serialNumber}
                        placeholderTextColor={palette.white}
                        placeholder={'enterSN'}
                        onChange={handleSerialNumChange}/>
                    <Text style={$error}>{t(error)}</Text>
                </View>
                <View style={$scanButtons}>
                    <TouchableOpacity
                        style={$otherOptionsStyle(isKeyboardOpen)}
                        onPress={handleOtherOptionsPress}>
                        <Text style={$otherOptionsText}>{t('otherOption')}</Text>
                        <ChevronIcon size={24} direction={ChevronIconDir.right}/>
                    </TouchableOpacity>
                    <Button
                        onPress={handleFinish}
                        title={'finish'}
                        disabled={isLoading}
                        style={$finish}/>
                    {/*<Button*/}
                    {/*    disabled={!serialNumber}*/}
                    {/*    textStyle={$textWhite}*/}
                    {/*    style={$continue} onPress={handleContinue} title={'continue'}/>*/}
                </View>
                {isLoading && <Loader showText={false} text={'saving'}/>}
            </ScanScreen>
            <PageIndicator
                style={$indicatorStyle}
                variant={'beads'}
                color={palette.white}
                activeColor={palette.green}
                count={3}
                current={0}
            />
        </ScreenX>
    )
}

const $finish: ViewStyle = {
    marginBottom: spacing.md,
}

export const $continue: TextStyle = {
    borderWidth: 1,
    borderColor: palette.white,
    backgroundColor: 'transparent',
    color: palette.white
}

const $otherOptionsStyle = (isKeyboardOpen: boolean) => {
    return {
        flexDirection: 'row',
        paddingBottom: spacing.md
    } as ViewStyle
};

const $otherOptionsText: TextStyle = {
    flex: 1,
    fontSize: fontSize.small,
    fontWeight: "500",
    color: palette.green,
    paddingHorizontal: spacing.xxs,
    textDecorationLine: 'underline',
}

const $otherOptionsBackIcon: ViewStyle = {
    flex: 1,
};

export const $scanButtons: ViewStyle = {
    flex: 1,
    justifyContent: 'flex-end',
    bottom: 20
}

const $inputs: ViewStyle = {
    justifyContent: "center",
    flex: 1
}

export const $orText: TextStyle = {
    ...$textWhite,
    ...$textCenter,
    fontWeight: 'bold',
    fontSize: normalize(14)
}

const $error: TextStyle = {
    flexDirection: 'row',
    textAlign: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs,
    color: palette.orange,
}

