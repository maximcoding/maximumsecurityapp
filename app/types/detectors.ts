export enum DetectorNameEnum {
    CornerWL = 'CornerWL',
    CornerAmWL = 'CornerAmWL',
    CurtainSlim = 'CurtainSlim',
    CurtainMiniWL = 'CurtainMiniWL',
    CurtainProAvWL = 'CurtainProAvWL',
    CurtainProWL = 'CurtainProWL',
    FloodWL = 'FloodWL',
    GuardWL = 'GuardWL',
    VipWL = 'VipWL',
    MagnetWL = 'MagnetWL',
    OutSmartWL = 'OutSmartWL',
    SirenWL = 'SirenWL',
    SmokeWL = 'SmokeWL',
    VibraSensWL = 'VibraSensWL',
    CurtainWL = 'CurtainWL',
    VibraMagWL = 'VibraMagVL'
}

export type DetectorType =
    '8' |
    '19' |
    '5' |
    '2' |
    '6' |
    'A' |
    'B' |
    '7' |
    '4' |
    '3' |
    '9' |
    '50' |
    '10' |
    '1C' |
    '1' |
    '1D';

export const DetectorNameTypeMap: { // @ts-ignore
    [key: DetectorNameEnum]: DetectorType
} = {
    [DetectorNameEnum.CornerWL]: '8',
    [DetectorNameEnum.CornerAmWL]: '19',
    [DetectorNameEnum.CurtainSlim]: '5',
    [DetectorNameEnum.CurtainMiniWL]: '2',
    [DetectorNameEnum.CurtainProAvWL]: '6',
    [DetectorNameEnum.CurtainProWL]: 'A',
    [DetectorNameEnum.FloodWL]: 'B',
    [DetectorNameEnum.GuardWL]: '7',
    [DetectorNameEnum.VipWL]: '4',
    [DetectorNameEnum.MagnetWL]: '3',
    [DetectorNameEnum.OutSmartWL]: '9',
    [DetectorNameEnum.SirenWL]: '50',
    [DetectorNameEnum.SmokeWL]: '10',
    [DetectorNameEnum.VibraSensWL]: '1C',
    [DetectorNameEnum.CurtainWL]: '1',
    [DetectorNameEnum.VibraMagWL]: '1D'
}
export const DetectorIdNameMap: { // @ts-ignore
    [key: DetectorType]: DetectorNameEnum
} = {
    '8': DetectorNameEnum.CornerWL,
    '19': DetectorNameEnum.CornerAmWL,
    '5': DetectorNameEnum.CurtainSlim,
    '2': DetectorNameEnum.CurtainMiniWL,
    '6': DetectorNameEnum.CurtainProAvWL,
    'A': DetectorNameEnum.CurtainProWL,
    'B': DetectorNameEnum.FloodWL,
    '7': DetectorNameEnum.GuardWL,
    '4': DetectorNameEnum.VipWL,
    '3': DetectorNameEnum.MagnetWL,
    '9': DetectorNameEnum.OutSmartWL,
    '50': DetectorNameEnum.SirenWL,
    '10': DetectorNameEnum.SmokeWL,
    '1C': DetectorNameEnum.VibraSensWL,
    '1': DetectorNameEnum.CurtainWL,
    '1D': DetectorNameEnum.VibraMagWL
}

export type Detector = {
    id: string;
    type?: number;
    params?: any;
}
