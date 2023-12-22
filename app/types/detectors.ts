export enum DetectorTypeName {
  Corner = 'Corner',
  CurtainMini = 'Curtain Mini',
  CurtainPro = 'Curtain Pro',
  CurtainSlim = 'Curtain Slim',
  FloodDetector = 'Flood Detector',
  Guard = 'Guard',
  Magnet = 'Magnet',
  Sig750 = 'SIG 750',
  Sirens = 'Sirens',
  Smoke = 'Smoke',
  SmokeHeat = 'Smoke Heat',
  VIP = 'VIP',
  OutSmart = 'Out Smart',
}

export const DetectorTypeId = {
  [DetectorTypeName.CurtainSlim]: 1,
  [DetectorTypeName.CurtainMini]: 2,
  [DetectorTypeName.Magnet]: 3,
  [DetectorTypeName.VIP]: 4,
  [DetectorTypeName.CurtainPro]: 6,
  [DetectorTypeName.Guard]: 7,
  [DetectorTypeName.Corner]: 8,
  [DetectorTypeName.OutSmart]: 9,
  [DetectorTypeName.Smoke]: 10,
  [DetectorTypeName.Sirens]: 50,

}
export const DetectorIdNameMap = {
  '1': DetectorTypeName.CurtainSlim,
  '2': DetectorTypeName.CurtainMini,
  '3': DetectorTypeName.Magnet,
  '4': DetectorTypeName.VIP,
  '6': DetectorTypeName.CurtainPro,
  '7': DetectorTypeName.Guard,
  '8': DetectorTypeName.Corner,
  '9': DetectorTypeName.OutSmart,
  '10': DetectorTypeName.Smoke,
  '50': DetectorTypeName.Sirens,
}

export type DetectorType = 1 | 2 | 3 | 4 | 6 | 7 | 8 | 9 | 10 | 50;

export type Detector = {
  id: string;
  type?: DetectorType;
  params?: any;
}
