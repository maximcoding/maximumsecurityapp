import {ErrorType, useStore} from "../store";
import {useApiService} from "../services/api.service";
import {useState} from "react";
import {Detector, DetectorIdNameMap, DetectorType, DetectorTypeId} from "../types/detectors";
import {defaultZone, Zone} from "../types/zone";
import {useRegexValidator} from "./useRegexValidator";
import {hexTypeToDecimal} from "../utils/DetectorUtils";
import {SystemParamPartition} from "../types/systemParams";

export const useDetectorValidator = () => {

  const maxLength = 9;

  const regexPattern = [
    '^[0-9A-Fa-f]{2}-', // '2 hex value and '-',
    '[0-9A-Fa-f]{6}', // 6 hex value
    `^.{${maxLength},}$`, // exactly 9 chars
  ];

  const {getZones, addZone, addDetector} = useApiService();
  const {setError, error, selectedHubId, uid, updatePartition, partitions, setIsLoading} = useStore();

  const {validatePattern} = useRegexValidator();

  const [inputValid, setInputValid] = useState(false);

  const parseValue = (value: string) => value?.toLocaleUpperCase().split('-');

  const validateAndSave = async (value: string) => {
    try {
      const isValid = await validate(value);
      if (isValid) {
        const {hexType, hexId} = isValid;
        const {zone, partition} = await saveData(hexType, hexId);
        return {zone, partition};
      }
      return isValid;
    } catch (error) {
      throw error
    } finally {
      setIsLoading(false);
    }
  }

  const saveData = async (hexType, hexId) => {
    try {
      const detector = {
        id: hexId,
        type: hexTypeToDecimal(hexType),
        params: '',
      } as Detector;
      const zone: Zone = await addZone(selectedHubId, defaultZone({detector} as Zone));
      if (zone) {
        const firstPartition = {...partitions[0]};
        const zones = firstPartition.zones?.length ? firstPartition.zones.split(',') : [];
        zones.push(zone.id.toString());
        firstPartition.zones = zones.join(',');
        const partition = await updatePartition(firstPartition);
        return {zone, partition}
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
    setError(unknownName ? {code: ErrorType.UnrecognizedDeviceType} : {});
    return !unknownName;
  }

  const _alreadyExist = async (hexId: string) => {
    const zones = await getZones(selectedHubId);
    const alreadyExist = zones?.some(zone => zone.detector.id === hexId);
    setError(alreadyExist ? {code: ErrorType.DeviceAlreadyExist} : {});
    return alreadyExist;
  }

  const _validateSN = () => {
    setError(inputValid ? '' : {code: ErrorType.InvalidSerialNumber});
    return inputValid;
  }


  const validateValue = (value: string) => setInputValid(validatePattern(value, regexPattern));

  return {
    inputValid,
    maxLength,
    validate,
    validateValue,
    validateAndSave,
    error,
    setError
  }
}
