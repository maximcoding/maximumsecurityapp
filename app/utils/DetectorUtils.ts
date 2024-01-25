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


export const incrementId = (array: any[]) => {
  let spaces = []
  array.forEach(el => spaces[+el.id - 1] = el.id);
  const firstMissing = spaces.findIndex(el => el === undefined);
  let nextId = 0;
  if (firstMissing > -1) {
    nextId = firstMissing;
  } else {
    nextId = Math.max(...array.map((item) => Number(item.id)));
  }
  let counter = +nextId + 1;
  return counter.toString().padStart(3, '0'); // Pad with leading zeros
}
