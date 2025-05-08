import {useStore} from "../store/app.store";
import {useApiService} from "../services/api.service";
import {useState} from "react";
import {Detector, DetectorIdNameMap, DetectorType} from "../types/detectors";
import {defaultSirenWireless, defaultZone, Zone} from "../types/zone";
import {useRegexValidator} from "./useRegexValidator";
import {
    buildSerialFromReported,
    hexTypeToDecimal, ID,
    ISerialWithReported,
    IValidSerialWithReport
} from "../utils/detector-utils";
import {ErrorMessage, ValidationMessage} from "../types/error";
import {useTranslation} from "react-i18next";
import {SirenWireless} from "../types/sirens.ts";
import {SystemParamPartition} from "../types/systemParams.ts";

export const useDetectorValidator = () => {

    const {t} = useTranslation();
    const detectorTypes: DetectorType[] = ['8', '19', '5', '2', '6', 'A', 'B', '7', '4', '3', '9', '50', '10', '1C', '1', '1D'];
    const serialNLength = 6;
    const serialNumberRegex = `[0-9a-fA-F]{${serialNLength}}$`;
    const regexPattern = [`^(${detectorTypes.join('|')})-${serialNumberRegex}`];

    // const pattern = new RegExp(`${detectorTypeRegex}-${serialNumberRegex}`);
    // console.log(pattern.test("1D-AFD111"));   // true
    // console.log(pattern.test("1-123900"));    // true
    // console.log(pattern.test("B-50A123"));    // true
    // console.log(pattern.test("19-ABCDEF"));   // true
    // console.log(pattern.test("2-12345"));     // false (hex part is not 6 characters)
    // console.log(pattern.test("X-123456"));    // false (invalid detector type)
    // console.log(pattern.test("1D-12345G"));   // false (invalid hex character 'G')
    const {getZones, addZone, updateZone, addSirenWireless, getPartitions} = useApiService();
    const {selectedHubId, partitions, setIsLoading, updatePartition} = useStore();
    const [error, setErrorState] = useState<string>();
    const [alreadyExistState, setAlreadyExistState] = useState<string>();
    // @ts-ignore
    const setError = (errorMessage: ValidationMessage | ErrorMessage, params?: any) => setErrorState(t(errorMessage, params))

    const {validatePattern} = useRegexValidator();

    const [inputValid, setInputValid] = useState(false);

    const parseValue = (value: string) => value?.toLocaleUpperCase().split('-');

    const validateAndSave = async (serial: string, reportedObj?: any) => {
        try {
            const result = await validate(serial);
            if (result.isValid && !result.isExist) {
                const [hexType, hexId] = parseValue(serial);
                const data = await _saveData(hexType, hexId, reportedObj);
                return {data, isValid: true};
            }
            return result;
        } catch (error) {
            throw error;
        } finally {
            setIsLoading(false);
        }
    }

    const _saveData = async (hexType, hexId, reportedObj?: any): Promise<{
        siren?: SirenWireless,
        zone?: Zone | any,
        partition?: SystemParamPartition
    }> => {
        try {
            const deviceType = hexTypeToDecimal(hexType);
            if (deviceType === 80) {
                const siren = await addSirenWireless(selectedHubId, defaultSirenWireless({sirenID: hexId} as SirenWireless));
                return {siren};
            } else {
                const detector = {
                    id: hexId,
                    type: Number(hexType),
                    params: reportedObj ? reportedObj['parameters'] : '0,0,0,0,0,0,0,0,0,0,0'
                } as Detector;
                const zone = await addZone(selectedHubId, defaultZone({detector} as Zone));
                if (zone) {
                    const partitions = await getPartitions(selectedHubId);
                    const zones = partitions[0]?.zones?.length ? partitions[0]?.zones.split(',') : [];
                    const zoneNumber = Number(zone?.id)?.toString();
                    if (!zones.includes(zoneNumber)) {
                        zones.push(zoneNumber);
                    }
                    const zonesInPartition = zones.map(ID)?.toString();
                    console.log('zonesInPartition ', zones);
                    const updatedPartition = {...partitions[0], zones: zonesInPartition}
                    const partition = await updatePartition(updatedPartition);
                    return {zone, partition}
                }
            }
        } catch (e) {
            throw e;
        }
    }

    const _alreadyExist = async (hexId: string, inputValid: boolean) => {
        const zones = await getZones(selectedHubId);
        const zoneExist: Zone = zones?.find(zone => zone.detector.id === hexId);
        if (!inputValid) {
            setError(!!zoneExist ? ValidationMessage.DeviceAlreadyAdded : null, {
                zoneName: zoneExist?.name,
                deviceId: hexId
            });
        }
        return zoneExist;
    }

    const validate = async (serial: string) => {
        const [hexType, hexId] = parseValue(serial);
        const isValid = _validateType(hexType as DetectorType);
        const isValidHex = validatePattern(serial, regexPattern);
        const zoneExist = await _alreadyExist(hexId, inputValid);
        return {result: serial, isValid, isExist: zoneExist};
    }

    const _validateType = (hexType: DetectorType) => {
        const unknownName = !DetectorIdNameMap[hexType];
        setError(unknownName ? ValidationMessage.UnrecognizedDeviceType : null);
        return !unknownName;
    }

    const validateValue = (value: string) => {
        const isValid = validatePattern(value, regexPattern);
        setError(isValid ? null : ValidationMessage.InvalidSerialNumber);
        setInputValid(isValid);
    }

    const validateValues = (reported, commandTimeUTC) => {
        const withSerials: ISerialWithReported[] = buildSerialFromReported(reported);
        const relevantByTime: IValidSerialWithReport[] = withSerials?.map(obj => {
            const reportedTimeUTC = reported[obj.reportedDetectorId]?.updated?.replace(" ", "T");
            const timeIsOk = reportedTimeUTC > commandTimeUTC;
            const valueIsOk = validatePattern(obj.serial, regexPattern);
            return {...obj, ...reported[obj.reportedDetectorId], valid: timeIsOk && valueIsOk};
        }).filter(obj => obj.valid);
        return relevantByTime;
    }

    return {
        inputValid,
        maxLength: serialNLength,
        validate,
        validateValue,
        validateValues,
        validateAndSave,
        error,
        parseValue,
        setError
    }
}
