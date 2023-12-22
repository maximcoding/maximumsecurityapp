export enum DetectorNameEnum {
  CurtainWireless = 'Curtain Wireless',
  CurtainWirelessMini = 'Curtain Wireless Mini',
  MAGNETWireless = 'MAGNET Wireless',
  VIPWireless = 'VIP Wireless',
  CurtainSlimWireless = 'Curtain Slim Wireless',
  CurtainProWireless = 'Curtain Pro Wireless',
  GuardWireless = 'Guard Wireless',
  CornerWireless = 'Corner Wireless',
  OutSmartWireless = 'Out Smart Wireless',

  FloodWireless = 'Flood Wireless',

  SmokeWireless = 'Smoke Wireless',

  WirelessSiren = 'Wireless Siren',

  Sig750 = 'SIG 750',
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
  // [DetectorNameEnum.CurtainWireless]: '01',
  [DetectorNameEnum.CurtainWirelessMini]: '02',
  [DetectorNameEnum.MAGNETWireless]: '03',
  [DetectorNameEnum.VIPWireless]: '04',
  [DetectorNameEnum.CurtainSlimWireless]: '05',
  [DetectorNameEnum.CurtainProWireless]: '06',
  [DetectorNameEnum.GuardWireless]: '07',
  [DetectorNameEnum.CornerWireless]: '08',
  [DetectorNameEnum.OutSmartWireless]: '09',

  [DetectorNameEnum.FloodWireless]: '0B',

  [DetectorNameEnum.SmokeWireless]: '10',

  [DetectorNameEnum.WirelessSiren]: '50',

}
export const DetectorIdNameMap: { // @ts-ignore
  [key: DetectorType]: DetectorNameEnum } = {
  '01': DetectorNameEnum.CurtainWireless,
  '02': DetectorNameEnum.CurtainWirelessMini,
  '03': DetectorNameEnum.MAGNETWireless,
  '04': DetectorNameEnum.VIPWireless,
  '05': DetectorNameEnum.CurtainSlimWireless,
  '06': DetectorNameEnum.CurtainProWireless,
  '07': DetectorNameEnum.GuardWireless,
  '08': DetectorNameEnum.CornerWireless,
  '09': DetectorNameEnum.OutSmartWireless,

  '0B': DetectorNameEnum.FloodWireless,


  '10': DetectorNameEnum.SmokeWireless,

  '50': DetectorNameEnum.WirelessSiren,
}

export type Detector = {
  id: string;
  type?: DetectorType;
  params?: any;
}
