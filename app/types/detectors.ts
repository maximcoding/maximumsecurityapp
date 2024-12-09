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
  VibraMagWL = 'VibraMagVL',
  Sig750 = 'SIG-750',
  SmokeHeat = 'Smoke Heat'
}

export type DetectorType =
  '01' |
  '02' |
  '03' |
  '04' |
  '05' |
  '06' |
  '07' |
  '08' |
  '09' |
  '0B' |
  '10' |
  '50';

export const DetectorTypeId: { // @ts-ignore
  [key: DetectorNameEnum]: DetectorType } = {
  [DetectorNameEnum.Sig750]: '01',
  [DetectorNameEnum.CurtainWL]: '01',
  [DetectorNameEnum.CurtainMiniWL]: '02',
  [DetectorNameEnum.MagnetWL]: '03',
  [DetectorNameEnum.VipWL]: '04',
  [DetectorNameEnum.CurtainSlim]: '05',
  [DetectorNameEnum.CurtainProWL]: '06',
  [DetectorNameEnum.GuardWL]: '07',
  [DetectorNameEnum.CornerWL]: '08',
  [DetectorNameEnum.OutSmartWL]: '09',
  [DetectorNameEnum.FloodWL]: '0B',
  [DetectorNameEnum.SmokeWL]: '10',
  [DetectorNameEnum.SirenWL]: '50',

}
export const DetectorIdNameMap: { // @ts-ignore
  [key: DetectorType]: DetectorNameEnum } = {
  '01': DetectorNameEnum.CurtainWL,
  '02': DetectorNameEnum.CurtainMiniWL,
  '03': DetectorNameEnum.MagnetWL,
  '04': DetectorNameEnum.VipWL,
  '05': DetectorNameEnum.CurtainSlim,
  '06': DetectorNameEnum.CurtainProWL,
  '07': DetectorNameEnum.GuardWL,
  '08': DetectorNameEnum.CornerWL,
  '09': DetectorNameEnum.OutSmartWL,

  '0B': DetectorNameEnum.FloodWL,


  '10': DetectorNameEnum.SmokeWL,

  '50': DetectorNameEnum.SirenWL,
}

export type Detector = {
  id: string;
  type?: number;
  params?: any;
}
