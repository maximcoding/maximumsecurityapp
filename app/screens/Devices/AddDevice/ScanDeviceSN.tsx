import React, {FC, useCallback, useEffect, useState} from "react"
import {SCREENS} from "../../index";
import {Button, TextInput} from "../../../components";
import {$textCenter, $textSmallWhite, $textWhite} from "../../../shared/styles";
import {useTranslation} from "react-i18next";
import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {fontSize, palette, spacing} from "../../../theme";
import {RouteProp} from "@react-navigation/native";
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

export interface ScanDeviceSNRouteParams {
    code?: string;
}

interface ScanDeviceSNRoute extends RouteProp<AddDeviceStackList, SCREENS.AddDetectorDeviceScanSN> {
    params?: ScanDeviceSNRouteParams | any
}

interface ScanDeviceSNScreenProps extends AddDeviceStackScreenProps<SCREENS.AddDetectorDeviceScanSN> {
    navigation: NativeStackNavigationProp<AddDeviceStackList, SCREENS.AddDetectorDeviceScanSN>,
    route: ScanDeviceSNRoute;
    onContinue: (zone: Zone, partition: SystemParamPartition) => void;
}

export const ScanDeviceSN: FC<ScanDeviceSNScreenProps> = (props?: ScanDeviceSNScreenProps) => {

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

    const onSuccess = (zone, partition) => {
        const {onContinue} = props;
        onContinue && onContinue(zone, partition);
    }

    const saveEntered = async () => {
        const isValid = await validate(serialNumber);
        if (isValid) {
            validateAndSave(serialNumber)
                .then(succeed => {
                    if (succeed) {
                        // @ts-ignore
                        const {zone, partition} = succeed;
                        const {onContinue} = props;
                        onContinue && onContinue(zone, partition);
                    }
                }).catch(err => {
                setError(ErrorMessage.CouldNotSaveSN, serialNumber);
            });
        }
    };

    const saveScanned = async () => {
        let response = null;
        for (const item of scannedItems) {
            const isValid = await validate(item);
            if (isValid) {
                response = await validateAndSave(item);
            }
        }
        if (response) {
            setIsLoading(true);
            onSuccess(response.zone, response.partition);
        } else {
            setError(ErrorMessage.CouldNotSaveScannedSN, serialNumber);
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

    const handleOtherOptionsPress = () => navigate(SCREENS.Instructions);

    const handleFinish = async () => {
        setIsLoading(true);
        if (scannedItems?.length) {
            if (inputValid) {
                await saveScanned();
            }
        } else {
            await saveEntered();
        }
        setIsLoading(false);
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
                    maxLength={maxLength}
                    editable={isEditable}
                    selectTextOnFocus={false}
                    value={serialNumber}
                    placeholderTextColor={palette.white}
                    placeholder={'enterSN'}
                    onChange={handleSerialNumChange}/>
            </View>
            <Text style={$error}>{t(error)}</Text>

            <TouchableOpacity
                style={$otherOptionsStyle(isKeyboardOpen)}
                onPress={handleOtherOptionsPress}>
                <Text style={$otherOptionsText}>{t('otherOption')}</Text>
                <ChevronIcon size={24} styles={$otherOptionsBackIcon} direction={ChevronIconDir.right}/>
            </TouchableOpacity>

            <View style={$scanButtons}>
                <Button
                    disabled={isLoading}
                    style={$finish} onPress={handleFinish} title={'finish'}/>
                <Button
                    disabled={!serialNumber}
                    textStyle={$textWhite}
                    style={$continue} onPress={handleContinue} title={'continue'}/>
            </View>
            {isLoading && <Loader showText={false} text={'saving'}/>}
        </ScanScreen>
    )
}

const $finish: ViewStyle = {
    marginBottom: spacing.md,
}

const $continue: TextStyle = {
    borderWidth: 1,
    borderColor: palette.white,
    backgroundColor: 'transparent',
    color: palette.white
}

const $otherOptionsStyle = (isKeyboardOpen: boolean) => {
    return {
        flexDirection: 'row',
        paddingTop: spacing.xxs,
        paddingBottom: isKeyboardOpen ? spacing.xl : 0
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

const $scanButtons: ViewStyle = {
    flex: 1,
    justifyContent: 'flex-end',
    bottom: 20
}

const $inputs: ViewStyle = {
    justifyContent: "center",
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
    height: 20,
    color: palette.orange,
}

