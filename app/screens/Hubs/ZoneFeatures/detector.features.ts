
// Enum for Detector Features
import {DetectorNameEnum} from "../../../types/detectors.ts";

export enum DetectorFeatureEnum {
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
    ActiveTime = 'ActiveTime'
}

// Feature Ranges for Detector Features
export const DetectorFeatureRange = {
    [DetectorFeatureEnum.PirSensitivity1]: [0, 20],
    [DetectorFeatureEnum.PirPulseNumber1]: [1, 4],
    [DetectorFeatureEnum.PirSensitivity2]: [0, 20],
    [DetectorFeatureEnum.PirPulseNumber2]: [1, 4],
    [DetectorFeatureEnum.MicrowaveSensitivity]: [0, 20],
    [DetectorFeatureEnum.MicrowavePulseNumber]: [1, 4],
    [DetectorFeatureEnum.AntimaskSensitivity]: [0, 20],
    [DetectorFeatureEnum.AntimaskClass]: [1, 3],
    [DetectorFeatureEnum.AntimaskResponseTime]: [20, 120],
    [DetectorFeatureEnum.Sensitivity]: [0, 20],
    [DetectorFeatureEnum.SoundType]: [1, 4],
    [DetectorFeatureEnum.ActiveTime]: [1, 600],
};

// Grouped Feature Sets for Reuse
// Base feature sets
const BASE_FEATURE_SETS = {
    PIR: [DetectorFeatureEnum.PirSensitivity1, DetectorFeatureEnum.PirPulseNumber1],
    PIR_EXTENDED: [DetectorFeatureEnum.PirSensitivity2, DetectorFeatureEnum.PirPulseNumber2],
    MICROWAVE: [DetectorFeatureEnum.MicrowaveSensitivity, DetectorFeatureEnum.MicrowavePulseNumber],
    ANTIMASK: [DetectorFeatureEnum.AntimaskSensitivity, DetectorFeatureEnum.AntimaskClass, DetectorFeatureEnum.AntimaskResponseTime],
    SIREN: [DetectorFeatureEnum.SoundType, DetectorFeatureEnum.ActiveTime],
};

// Detector Features Mapping
const DETECTOR_FEATURE_RULES: Record<DetectorNameEnum, (DetectorFeatureEnum | DetectorFeatureEnum[])[]> = {
    [DetectorNameEnum.CornerWL]: [BASE_FEATURE_SETS.PIR],
    [DetectorNameEnum.CornerAmWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.ANTIMASK, DetectorFeatureEnum.ResetAntimaskButton],
    [DetectorNameEnum.CurtainSlim]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.MICROWAVE, BASE_FEATURE_SETS.ANTIMASK, DetectorFeatureEnum.ResetAntimaskButton],
    [DetectorNameEnum.CurtainMiniWL]: [BASE_FEATURE_SETS.PIR],
    [DetectorNameEnum.CurtainProAvWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.PIR_EXTENDED, BASE_FEATURE_SETS.MICROWAVE, BASE_FEATURE_SETS.ANTIMASK, DetectorFeatureEnum.Sensitivity],
    [DetectorNameEnum.CurtainProWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.PIR_EXTENDED, BASE_FEATURE_SETS.MICROWAVE, BASE_FEATURE_SETS.ANTIMASK, DetectorFeatureEnum.Sensitivity],
    [DetectorNameEnum.GuardWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.PIR_EXTENDED, BASE_FEATURE_SETS.MICROWAVE, BASE_FEATURE_SETS.ANTIMASK, DetectorFeatureEnum.Sensitivity],
    [DetectorNameEnum.OutSmartWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.PIR_EXTENDED, BASE_FEATURE_SETS.MICROWAVE, BASE_FEATURE_SETS.ANTIMASK, DetectorFeatureEnum.Sensitivity],
    [DetectorNameEnum.FloodWL]: [DetectorFeatureEnum.Sensitivity],
    [DetectorNameEnum.VibraMagWL]: [DetectorFeatureEnum.Sensitivity],
    [DetectorNameEnum.VipWL]: [BASE_FEATURE_SETS.PIR, BASE_FEATURE_SETS.PIR_EXTENDED, BASE_FEATURE_SETS.ANTIMASK, DetectorFeatureEnum.Sensitivity],
    [DetectorNameEnum.MagnetWL]: [],
    [DetectorNameEnum.SmokeWL]: [],
    [DetectorNameEnum.SirenWL]: [BASE_FEATURE_SETS.SIREN],
    [DetectorNameEnum.CurtainWL]: [BASE_FEATURE_SETS.PIR],
    [DetectorNameEnum.VibraSensWL]: [],
    [DetectorNameEnum.SmokeHeat]: [],
    [DetectorNameEnum.Sig750]: []
};

/**
 * Returns the list of features supported by a detector.
 * @param {DetectorNameEnum} detectorName - The name of the detector.
 * @returns {DetectorFeatureEnum[]} - Array of supported features.
 */
export const getDetectorFeatures = (detectorName: DetectorNameEnum): DetectorFeatureEnum[] => {
    const features = DETECTOR_FEATURE_RULES[detectorName] || [];
    return features.flat();
};

/**
 * Generic function to check if a detector supports a specific feature.
 * @param {DetectorNameEnum} detectorName - The name of the detector.
 * @param {DetectorFeatureEnum} feature - The feature to check.
 * @returns {boolean} - True if the feature is supported, false otherwise.
 */
export const detectorSupportsFeature = (detectorName: DetectorNameEnum, feature: DetectorFeatureEnum): boolean => {
    const features = getDetectorFeatures(detectorName);
    return features.includes(feature);
};


// console.log(getDetectorFeatures(DetectorNameEnum.CornerWL));
// Output: ['PirSensitivity1', 'PirPulseNumber1']
