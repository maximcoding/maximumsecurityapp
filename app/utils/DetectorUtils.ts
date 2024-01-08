import {DetectorIdNameMap, DetectorType} from "../types/detectors";
import {DevicePng} from "../assets";
import {Zone} from "../types/zone";

export const decimalTypeToHex = (decimal: number) => {
  const parsed = "0" + decimal?.toString(16)?.toUpperCase();
  return !!DetectorIdNameMap[parsed] ? parsed as DetectorType : null;
}

export const hexTypeToDecimal = (hexType: DetectorType) => {
  const decimalValue = parseInt(hexType, 16);
  return decimalValue;
}

export const getDetectorImage = (zone: Zone) => {
  const detectorName = DetectorIdNameMap[decimalTypeToHex(zone.detector.type)];
  return DevicePng[detectorName];
}

export const getDetectorName = (zone: Zone) => {
  return DetectorIdNameMap[decimalTypeToHex(zone.detector.type)];
}


export const incrementId = (res: any[]) => {
  return +res[res?.length - 1]?.id + 1 || 1;
}
