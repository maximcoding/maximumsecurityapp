import {FailResponse} from "./types/zone";
import {BooleanType, Location, NetworkCellular, NetworkLan, NetworkWifi} from "./types/device";
import {CentralStations} from "./types/centralStations";
import {SystemParams} from "./types/systemParams";
import {SirenWireless} from "./types/sirens.ts";

export const desiredConfigDefaults = {
    audio: {
        volCall: 100,
        volSpk: 75,
    },
    sysParams: {
        disableTroubleInAutoArm: 0,
        rfJam: {
            enable: 1,
            threshold: -45,
            time: 60
        }
    } as SystemParams,
    centralStations: {
        eventCloseTime: 60,
        retryCount: 3,
        retryInterval: 20
    } as CentralStations
}


export const zoneDefaults = {
    name: '',
    detector: {},
    '24H': 0,
    bell: 0,
    disabled: 0,
    silent: 0,
    userCanDisable: 1,
    userDisabled: 0,
    enterDelay: 10,
    exitDelay: 20,
    counterEventNum: 0,
    failResponse: FailResponse.Tamper,
    keepAlive: 3600,
    slaveTo: '',
    master: 0,
    autoDisableCount: 0,
    relayActive: 0,
}

export const networkCellularDefaults: NetworkCellular = {
    apn: '',
    enabled: 0,
    prio: 400,
    psw: "",
    user: ''
}

export const networkLanDefaults: NetworkLan = {
    prio: 400,
    enabled: 0,
    defaultGW: "",
    staticIP: "0.0.0.0"
}

export const networkWifiDefaults: NetworkWifi = {
    prio: 400,
    enabled: 0,
    psw: "",
    ssid: "",
    staticIP: '0.0.0.0'
}

export const locationDefaults: Location = {
    lat: 0,
    lon: 0
}

export const sirenDefaults: SirenWireless = {
    delay: 5,
    duration: 10,
    enabled: 1,
    sirenID: '',
    sound: 2
}
