export type BooleanType = 0 | 1;

export type Device = {
    id: string;
    name: string;
    status: DeviceStatus;
}

export enum DeviceStatus {
    Disarmed = 0,
    Armed = 1
}

export type DeviceAudio = {
    volCall: number;
    volSpk: number;
}

export interface NetworkCellular {
    prio: number;
    apn: any;
    enabled: BooleanType;
    psw: string;
    user: string;
}

export interface NetworkLan {
    prio: number;
    enabled: BooleanType;
    defaultGW: any;
    staticIP: any;
}

export interface NetworkWifi {
    prio: number;
    enabled: BooleanType;
    psw: string;
    ssid: string;
    staticIP: string;
}

export type DeviceNetwork = {
    enabled: BooleanType;
    cellular: NetworkCellular;
    lan: NetworkLan;
    wifi: NetworkWifi;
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


