

export type BooleanType = 0 | 1;

export type IDevice = {
  id: string;
  name: string;
  status: DeviceStatus;
}

export enum DeviceStatus {
  Disarmed =0,
  Armed = 1
}

export type DeviceAudio = {
  volCall: number;
  volSpk: number;
}

export type DeviceNetwork = {
  enabled: BooleanType;
  cellular: {
    prio: number;
    apn: any;
    enabled: BooleanType;
    psw: string;
    user: string;
  }
  lan: {
    prio: number;
    enabled: BooleanType;
    defaultGT: any;
    staticIP: any;
  }
  wifi: {
    prio: number;
    enabled: BooleanType;
    psw: string;
    ssid: string;
  }
}

export type DeviceTimer = {
  reportDelay: {
    batFail: number;
    commFail: number;
    vinFail: number;
  }
}

export type AutoArm = {
  daily: {
    days: string;
    enable: BooleanType;
    startTime: string;
  }
  oneTime: {
    enable: BooleanType;
    startDateTime: string;
  }
}

export type Location = {
  lat: number;
  lon: number;
}

export type RemoteDebug = {
  addr: string;
  port: number;
}


