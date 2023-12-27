import {ErrorType, useStore} from "../store";
import {useApiService} from "../services/api.service";
import {useState} from "react";
import {Detector, DetectorIdNameMap, DetectorType, DetectorTypeId} from "../types/detectors";
import {defaultZone} from "../types/zone";
import {useRegexValidator} from "./useRegexValidator";
import {hexTypeToDecimal} from "../utils/DetectorUtils";

export const useDetectorValidator = () => {

  const maxLength = 9;

  const regexPattern = [
    '^[0-9A-Fa-f]{2}-', // '2 hex value and '-',
    '[0-9A-Fa-f]{6}', // 6 hex value
    `^.{${maxLength},}$`, // exactly 9 chars
  ];

  const {getZones, addZone, addDetector} = useApiService();
  const {setError, error, selectedHubId, uid} = useStore();

  const {validatePattern} = useRegexValidator();

  const [inputValid, setInputValid] = useState(false);

  const parseValue = (value: string) => value?.toLocaleUpperCase().split('-');

  const validateAndSave = async (value: string, onSuccess: (detector) => any) => {

    const isValid = await validate(value);

    if (isValid) {
      const {hexType, hexId} = isValid;
      await saveData(hexType, hexId, onSuccess);
    }
  }

  const saveData = async (hexType, hexId, onSuccess: (detector) => any) => {

    const zoneId: number = await addZone(selectedHubId, defaultZone());

    if (zoneId) {
      const detector = {
        id: hexId,
        type: hexTypeToDecimal(hexType),
        params: '',
      } as Detector;
      await addDetector(uid, selectedHubId, zoneId, detector);
      onSuccess(detector);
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


  const validateValue = (value: string) => {
    const isValid = validatePattern(value, regexPattern);
    setInputValid(isValid);
  };

  return {
    maxLength,
    validateValue,
    validateAndSave,
    error,
    setError
  }
}
