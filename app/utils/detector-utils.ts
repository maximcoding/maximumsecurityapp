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

export const isHex = (str: string) => {
    const hexRegex = /^[0-9a-fA-F]+$/;
    return hexRegex.test(str);
}


export interface ISerialWithReported {
    serial: string;
    reportedDetectorId: string;
}

export interface IValidSerialWithReport extends ISerialWithReported {
    valid: boolean;
}

export const buildSerialFromReported = (reported) => {
    return Object.keys(reported)
        .filter(isHex)
        .map((reportedHexKey) => {
            const decType = Number(reported[reportedHexKey]?.type) || null;
            const decId = reportedHexKey?.trim();
            return decType ? {
                serial: `${decimalTypeToHex(decType)}-${decId}`,
                reportedDetectorId: decId,
            } as ISerialWithReported : null;
        })
        .filter(Boolean);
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

// high: 3.2 - 4
// Medium: 3-3.15
// low: <2.95
export const calculateBattery = (battery: number) => {
    if (battery >= 3200) {
        return 100;
    } else if (battery >= 2950 && battery < 3200) {
        return 50;
    } else if (battery < 2950) {
        return 20;
    } else {
        return 0;
    }
}

// const uniqueZones = uniqueByKey(zones, 'detector.id');
// OR
// const uniqueZonesByName = uniqueByKey(zones, 'name');
export const uniqueByKey = (arr, keyPath) => {
    const seen = new Set();
    const getValue = (obj, path) => path.split('.').reduce((o, k) => o?.[k], obj);

    return arr.filter(item => {
        const key = getValue(item, keyPath);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
};


export const uniqueByMainKey = (arr) => {
    const seen = new Set();
    return arr.filter(obj => {
        const hexKey = Object.keys(obj).find(k => k !== "active");
        if (seen.has(hexKey)) return false;
        seen.add(hexKey);
        return true;
    });
};

