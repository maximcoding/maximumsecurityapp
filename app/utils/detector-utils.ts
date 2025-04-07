import {DetectorIdNameMap, DetectorNameEnum, DetectorType} from "../types/detectors";
import {DevicePng} from "../assets";
import {Zone} from "../types/zone";

export const decimalTypeToHex = (decimal: number) => {
    const parsed = decimal?.toString(16)?.toUpperCase();
    return !!DetectorIdNameMap[parsed] ? parsed as DetectorType : null;
}

export const hexTypeToDecimal = (hexType: DetectorType) => {
    const decimalValue = parseInt(hexType, 16);
    return decimalValue;
}

export const getDetectorImage = (zone: Zone) => {
    const hexId = decimalTypeToHex(zone.detector.type);
    const detectorName = DetectorIdNameMap[hexId];
    return DevicePng[detectorName];
}

export const getSirenImage = () => DevicePng[DetectorNameEnum.SirenWL];

export const getDetectorName = (zone: Zone) => {
    return DetectorIdNameMap[decimalTypeToHex(zone.detector.type)];
}

const isHex = (str: string) => {
    const hexRegex = /^[0-9a-fA-F]+$/;
    return hexRegex.test(str);
}


export const getSerialFromReportedDetector = (res) => {
    if (!res) {
        return null;
    }
    const supportedToBeSerial = Object.keys(res).filter(isHex)[0];
    if (!isHex(supportedToBeSerial)) {
        console.log('getSerialFromReportedDetector : serial is not hex', supportedToBeSerial);
        return null;
    }
    const decType = Number(res[supportedToBeSerial]?.type) || null;
    if (supportedToBeSerial && decType) {
        const hexType = decimalTypeToHex(decType);
        return `${hexType}-${supportedToBeSerial.trim()}`;
    }
};


export const incrementId = (array: any[]) => {
    let spaces = [];
    let counter = 1;
    if (array?.length) {
        let nextId = Math.max(...array?.map((item) => Number(item.id)));
        array.forEach(el => spaces[+el.id - 1] = el.id);
        const missing = spaces.findIndex(el => el === undefined);
        if (missing > -1) {
            nextId = missing;
        }
        counter = +nextId + 1;
    }
    return ID(counter);
}

export const ID = (index: number) => {
    if (index?.toString().startsWith('0')) {
        return index;
    }
    return index?.toString().padStart(3, '0');
}

export const ID_SMALL = (index: number) => {
    if (index?.toString().startsWith('0')) {
        return index;
    }
    return index?.toString().padStart(2, '0');
}


export const calculateBattery = (battery: number) => {
    if (battery >= 3950 && battery <= 4300) {
        return 100;
    } else if (battery >= 3650 && battery < 3950) {
        return 50;
    } else if (battery >= 3000 && battery < 3650) {
        return 20;
    } else {
        return 0;
    }
}
