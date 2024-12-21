// Enum for Detector Features
import {DetectorNameEnum} from "../../../types/detectors.ts";

export enum DetectorFeatureType {
    PirSensitivity1 = 'PirSensitivity1',
    PirPulseNumber1 = 'PirPulseNumber1',
    PirSensitivity2 = 'PirSensitivity2',
    PirPulseNumber2 = 'PirPulseNumber2',
    MicrowaveSensitivity = 'MicrowaveSensitivity',
    MicrowavePulseNumber = 'MicrowavePulseNumber',
    AntimaskSensitivity = 'AntimaskSensitivity',
    AntimaskClass = 'AntimaskClass',
    AntimaskResponseTime = 'AntimaskResponseTime',
    ResetAntimaskButton = 'ResetAntimaskButton',
    Sensitivity = 'Sensitivity',
    SoundType = 'SoundType',
    ActiveTime = 'ActiveTime',
    Led = 'Led',
    SleepTime = 'SleepTime',
    SleepTimeSec = 'SleepTimeSec'
}

export const DetectorParamIndex = {
    [DetectorFeatureType.PirSensitivity1]: 0,
    [DetectorFeatureType.PirPulseNumber1]: 1,
    [DetectorFeatureType.PirSensitivity2]: 2,
    [DetectorFeatureType.PirPulseNumber2]: 3,
    [DetectorFeatureType.MicrowaveSensitivity]: 4,
    [DetectorFeatureType.MicrowavePulseNumber]: 5,
    [DetectorFeatureType.AntimaskSensitivity]: 6,
    ['notInUse']: 7,
    [DetectorFeatureType.Led]: 8,
    [DetectorFeatureType.SleepTime]: 9,
    [DetectorFeatureType.SleepTimeSec]: 10,
    [DetectorFeatureType.AntimaskClass]: 11,
    [DetectorFeatureType.AntimaskResponseTime]: 12, // not in params
    [DetectorFeatureType.ResetAntimaskButton]: 13, // not in params
    [DetectorFeatureType.Sensitivity]: 14, // (not in params ) flood , vibrasens-wl, vibra-mag-wl only
    [DetectorFeatureType.SoundType]: 15, // (not in params) siren only
    [DetectorFeatureType.ActiveTime]: 16 // (not in params)
}

// Grouped Feature Sets for Reuse
// Base feature sets
const BASE_FEATURE_SETS = {
    PIR: [DetectorFeatureType.PirSensitivity1, DetectorFeatureType.PirPulseNumber1],
    PIR_EXTENDED: [DetectorFeatureType.PirSensitivity2, DetectorFeatureType.PirPulseNumber2],
    MICROWAVE: [DetectorFeatureType.MicrowaveSensitivity, DetectorFeatureType.MicrowavePulseNumber],
    ANTIMASK: [DetectorFeatureType.AntimaskSensitivity, DetectorFeatureType.AntimaskClass, DetectorFeatureType.AntimaskResponseTime, DetectorFeatureType.ResetAntimaskButton],
    LED_SLEEP: [DetectorFeatureType.Led, DetectorFeatureType.SleepTime, DetectorFeatureType.SleepTimeSec]
};

// Detector Features Mapping
const DETECTOR_FEATURE_RULES: Record<DetectorNameEnum, (DetectorFeatureType | DetectorFeatureType[])[]> = {
    [DetectorNameEnum.CornerWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.LED_SLEEP],
    [DetectorNameEnum.CornerAmWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.LED_SLEEP, BASE_FEATURE_SETS.ANTIMASK],
    [DetectorNameEnum.CurtainSlim]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.LED_SLEEP, BASE_FEATURE_SETS.MICROWAVE, BASE_FEATURE_SETS.ANTIMASK],
    [DetectorNameEnum.CurtainMiniWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.LED_SLEEP],
    [DetectorNameEnum.CurtainProAvWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.PIR_EXTENDED, BASE_FEATURE_SETS.MICROWAVE, BASE_FEATURE_SETS.LED_SLEEP, BASE_FEATURE_SETS.ANTIMASK],
    [DetectorNameEnum.CurtainProWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.PIR_EXTENDED, BASE_FEATURE_SETS.MICROWAVE, BASE_FEATURE_SETS.ANTIMASK],
    [DetectorNameEnum.FloodWL]: [BASE_FEATURE_SETS.LED_SLEEP, DetectorFeatureType.Sensitivity],
    [DetectorNameEnum.GuardWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.PIR_EXTENDED, BASE_FEATURE_SETS.MICROWAVE, BASE_FEATURE_SETS.LED_SLEEP, BASE_FEATURE_SETS.ANTIMASK],
    [DetectorNameEnum.VipWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.PIR_EXTENDED, BASE_FEATURE_SETS.ANTIMASK],
    [DetectorNameEnum.MagnetWL]: [BASE_FEATURE_SETS.LED_SLEEP],
    [DetectorNameEnum.SmokeWL]: [BASE_FEATURE_SETS.LED_SLEEP],
    [DetectorNameEnum.OutSmartWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.PIR_EXTENDED, BASE_FEATURE_SETS.MICROWAVE, BASE_FEATURE_SETS.ANTIMASK],
    [DetectorNameEnum.SirenWL]: [DetectorFeatureType.Led, DetectorFeatureType.SoundType, DetectorFeatureType.ActiveTime],
    [DetectorNameEnum.CurtainWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.LED_SLEEP],
    [DetectorNameEnum.VibraSensWL]: [BASE_FEATURE_SETS.LED_SLEEP],
    [DetectorNameEnum.VibraMagWL]: [BASE_FEATURE_SETS.LED_SLEEP, DetectorFeatureType.Sensitivity]
};

/**
 * Returns the list of features supported by a detector.
 * @param {DetectorNameEnum} detectorName - The name of the detector.
 * @returns {DetectorFeatureType[]} - Array of supported features.
 */
export const getDetectorFeatures = (detectorName: DetectorNameEnum): DetectorFeatureType[] => {
    const features = DETECTOR_FEATURE_RULES[detectorName] || [];
    return features.flat();
};

/**
 * Generic function to check if a detector supports a specific feature.
 * @param {DetectorNameEnum} detectorName - The name of the detector.
 * @param {DetectorFeatureType} feature - The feature to check.
 * @returns {boolean} - True if the feature is supported, false otherwise.
 */
export const detectorSupportsFeature = (detectorName: DetectorNameEnum, feature: DetectorFeatureType): boolean => {
    const features = getDetectorFeatures(detectorName);
    return features.includes(feature);
};


// console.log(getDetectorFeatures(DetectorNameEnum.CornerWL));
// Output: ['PirSensitivity1', 'PirPulseNumber1']
