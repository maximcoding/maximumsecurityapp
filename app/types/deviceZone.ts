export enum FailResponse {
  Tamper = 1,
  LowBattery = 2,
  LosDevice = 4,
  AntiMask = 8
}

export enum DetectorTypeName {
  CurtainWireless = 'Curtain Wireless',
  CurtainWirelessMini = 'Curtain Wireless mini',
  MagnetWireless = 'Magnet wireless',
  VIPWireless = 'VIP wireless',
  CurtainProWireless = 'CurtainPro wireless',
  GuardWireless = 'Guard wireless',
  CornerWireless = 'Corner wireless',
  OutSmartWireless = 'Out smart wireless',
  SmokeWireless = 'Smoke wireless',
  WirelessSirens = 'Wireless siren'
}

export const DetectorTypeId = {
  [DetectorTypeName.CurtainWireless]: "1",
  [DetectorTypeName.CurtainWirelessMini]: "2",
  [DetectorTypeName.MagnetWireless]: "3",
  [DetectorTypeName.VIPWireless]: "4",
  [DetectorTypeName.CurtainProWireless]: "6",
  [DetectorTypeName.GuardWireless]: "7",
  [DetectorTypeName.CornerWireless]: "8",
  [DetectorTypeName.OutSmartWireless]: "9",
  [DetectorTypeName.SmokeWireless]: "10",
  [DetectorTypeName.WirelessSirens]: "50",

}

export const deviceTypes = [
  {id: '1', name: DetectorTypeName.CurtainWireless},
  {id: '2', name: DetectorTypeName.CurtainWirelessMini},
  {id: '3', name: DetectorTypeName.MagnetWireless},
  {id: '4', name: DetectorTypeName.VIPWireless},
  {id: '6', name: DetectorTypeName.CurtainProWireless},
  {id: '7', name: DetectorTypeName.GuardWireless},
  {id: '8', name: DetectorTypeName.CornerWireless},
  {id: '9', name: DetectorTypeName.OutSmartWireless},
  {id: '10', name: DetectorTypeName.SmokeWireless},
  {id: '50', name: DetectorTypeName.WirelessSirens},
];


export interface DeviceZone {
  name: string; // Leaving Room
  '24H': number; //
  bell: number; // 0 or 1
  disable: number; // 0
  silent: number; // 0
  userCanDisable: number; // 1
  userDisabled: number;  // 0
  enterDelay: number; // 10
  existDelay: number; // 20
  counterEventNum: number; // 5
  failResponse: FailResponse;
  keepAlive: number; // delay in seconds 3600 ( min 1 hour , max 24hours )
  detector: {
    id: string;
    type: DetectorTypeName;
    params: any;
  }
  slaveTo: string;
  master: number;
  autoDisableCount: number;
  relayActive: number;
}
