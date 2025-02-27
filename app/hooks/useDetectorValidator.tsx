import {useStore} from "../store/app.store";
import {useApiService} from "../services/api.service";
import {useState} from "react";
import {Detector, DetectorIdNameMap, DetectorType} from "../types/detectors";
import {defaultSirenWireless, defaultZone, Zone} from "../types/zone";
import {useRegexValidator} from "./useRegexValidator";
import {hexTypeToDecimal} from "../utils/detector-utils";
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
    const {getZones, addZone, updateZone, addSirenWireless} = useApiService();
    const {selectedHubId, updatePartition, partitions, setIsLoading} = useStore();
    const [error, setErrorState] = useState<string>();
    // @ts-ignore
    const setError = (errorMessage: ValidationMessage | ErrorMessage, params?: any) => setErrorState(t(errorMessage, params))

    const {validatePattern} = useRegexValidator();

    const [inputValid, setInputValid] = useState(false);

    const parseValue = (value: string) => value?.toLocaleUpperCase().split('-');

    const validateAndSave = async (value: string) => {
        try {
            const isValid = await validate(value);
            if (isValid) {
                const {hexType, hexId} = isValid;
                return await saveData(hexType, hexId);
            }
            return isValid;
        } catch (error) {
            throw error
        } finally {
            setIsLoading(false);
        }
    }

    const saveData = async (hexType, hexId): Promise<{
        siren?: SirenWireless,
        zone?: Zone,
        partition?: SystemParamPartition
    }> => {
        try {
            const deviceType = hexTypeToDecimal(hexType);
            if (deviceType === 80) {
                const siren = await addSirenWireless(selectedHubId, defaultSirenWireless({sirenID: hexId} as SirenWireless));
                return {siren};
            } else {
                const detector = {id: hexId, type: deviceType, params: '0,0,0,0,0,0,0,0,0,0,0'} as Detector;
                const zone = await addZone(selectedHubId, defaultZone({detector} as Zone));
                if (zone) {
                    const firstPartition = {...partitions[0]};
                    const zones = firstPartition.zones?.length ? firstPartition.zones.split(',') : [];
                    zones.push(zone.id.toString());
                    firstPartition.zones = zones.join(',');
                    const partition = await updatePartition(firstPartition);
                    return {zone, partition}
                }
            }
        } catch (e) {
            throw e;
        }
    }

    const validate = async (value: string) => {

        if (!_validateSN()) {
            return false;
        }

        const [hexType, hexId] = parseValue(value);

        const typeIsValid = _validateType(hexType as DetectorType);
        if (!typeIsValid) {
            return false;
        }

        const alreadyExist = await _alreadyExist(hexId);
        if (alreadyExist) {
            return false;
        }

        return {hexType, hexId};
    }

    const _validateType = (hexType: DetectorType) => {
        const unknownName = !DetectorIdNameMap[hexType];
        setError(unknownName ? ValidationMessage.UnrecognizedDeviceType : null);
        return !unknownName;
    }

    const _alreadyExist = async (hexId: string) => {
        const zones = await getZones(selectedHubId);
        const alreadyExist: Zone = zones?.find(zone => zone.detector.id === hexId);
        setError(!!alreadyExist ? ValidationMessage.DeviceAlreadyAdded : null, {zoneName: alreadyExist?.name});
        return alreadyExist;
    }

    const _validateSN = () => {
        setError(inputValid ? null : ValidationMessage.InvalidSerialNumber);
        return inputValid;
    }

    const validateValue = (value: string) => {
        setInputValid(validatePattern(value, regexPattern));
    }

    return {
        inputValid,
        maxLength: serialNLength,
        _alreadyExist,
        validate,
        validateValue,
        validateAndSave,
        error,
        parseValue,
        setError
    }
}
