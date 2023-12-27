import {DetectorIdNameMap, DetectorType} from "../types/detectors";

export const decimalTypeToHex = (decimal: number) => {
  const parsed = "0" + decimal?.toString(16)?.toUpperCase();
  return !!DetectorIdNameMap[parsed] ? parsed as DetectorType : null;
}

export const hexTypeToDecimal = (hexType: DetectorType) => {
  const decimalValue = parseInt(hexType, 16);
  return decimalValue;
}
