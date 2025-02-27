import {Detector} from "./detectors";
import {sirenDefaults, zoneDefaults} from "../desire-defaults";
import {SirenWireless} from "./sirens.ts";

export enum FailResponse {
    Tamper = 1,
    LowBattery = 2,
    LosDevice = 4,
    AntiMask = 8
}

export type Zone = {
    id?: string;
    bat: number;
    rssi: number;
    name: string; // Leaving Room
    '24H': number; // 0 or 1
    bell: number; // 0 or 1
    disabled: number; // 0
    silent: number; // 0
    userCanDisable: number; // 1
    userDisabled: number;  // 0
    enterDelay: number; // 10
    exitDelay: number; // 20
    counterEventNum: number; // 5
    failResponse: FailResponse;
    keepAlive: number; // delay in seconds 3600 ( min 1 hour , max 24hours )
    detector: Detector,
    slaveTo: string;
    master: number;
    autoDisableCount: number;
    relayActive: number;
}

export const defaultZone = (zone?: Zone) => {
    return {
        ...zoneDefaults,
        ...zone
    } as Zone;
}

export const defaultSirenWireless = (siren?: SirenWireless) => {
    return {
        ...sirenDefaults,
        ...siren,
    } as SirenWireless;
}
