import {writeFirebase} from "./api.service";
import {ID} from "../utils/detector-utils";
import {Alert} from "react-native";
import debounce from "../utils/debounce.ts";

const path = (hubId: string) => `devices/${hubId}/desired/cmd`;


// Upload current log to cloud storage Return: OK on success
export const cmdLogUpload = async (uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `log upload:${time}:${uid}`;
    await writeFirebase(cmd, (res) => onResponse(res));
}

export const cmdZoneLearnStart = async (uid: string, selectedHubId: string, onResponse: (res: any) => any) => {
    const time = new Date().getTime().toString();
    const cmd = `zone learn start :${time}:${uid}`;
    const call = async () => writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    debounce(call(), 400);
    return Promise.resolve(true);
}

export const cmdZoneLearnStop = async (uid: string, selectedHubId: string, onResponse: (res: any) => any) => {
    const time = new Date().getTime().toString();
    const cmd = `zone learn stop :${time}:${uid}`;
    const call = async () => await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    debounce(call(), 400);
    return Promise.resolve(true);
}

export const cmdFullArm = async (selectedHubId: string, pinCode: string, uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `full arm ${pinCode}:${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const cmdFullDisarm = async (selectedHubId: string, pinCode: string, uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `full disarm ${pinCode}:${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const cmdPartArm = async (selectedHubId: string, partitionId: number, pinCode: string, uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `part arm ${ID(partitionId)} ${pinCode}:${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const cmdPartDisarm = async (selectedHubId: string, partitionId: number, pinCode: string, uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `part disarm ${ID(partitionId)} ${pinCode}:${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

// only if is Shabbat Mode is set to MANUAL or MANUAL_AND_AUTO
export const cmdShabbatModeStart = async (selectedHubId: string, uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `shabbat mode start:${time}:${uid}`;
    try {
        const call = async () => writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
        debounce(call(), 300);
    } catch (e) {
        Alert.alert(e.message);
    }
}
export const cmdShabbatModeStop = async (selectedHubId: string, uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `shabbat mode stop:${time}:${uid}`;
    try {
        const call = async () => writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
        debounce(call(), 300);
    } catch (e) {
        Alert.alert(e.message);
    }
}

export const cmdReportZones = async (uid: string, selectedHubId: string, onResponse: (res: any) => any) => {
    const time = new Date().getTime().toString();
    const cmd = `report zones:${time}:${uid}`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}

export const cmdRssiTestStart = async (selectedHubId: string, detectorId: string, onResponse: any) => {
    const cmd = detectorId ? `rssi test ${detectorId}` : `rssi test all`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}

export const cmdRssiTestStop = async (selectedHubId: string, onResponse: any) => {
    const cmd = `rssi test stop`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}


//1. write params to in common way desired->zones->XYZ->detector->ABCDEF->params
//. then run command.
export const cmdWriteDetParams = async (uid: string, selectedHubId: string, detectorId: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `det params write ${detectorId}:${time}:${uid}`;
    try {
        const call = async () => await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
        debounce(call(), 500);
    } catch (e) {
        Alert.alert(e.message);
    }
}

// read from reported->detectors->ABCDEF
export const cmdReadDetParams = async (uid: string, selectedHubId: string, detectorId: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `det params read ${detectorId}:${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const cmdDetectorLedON = async (uid: string, selectedHubId: string, detectorId: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `det params ledON ${detectorId}:${time}:${uid}`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}


// params only -> LED, SOUND TYPE, ACTIVE TIME
export const cmdSirenWirelessWrite = async (uid: string, selectedHubId: string, detectorId: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `siren wireless write ${detectorId}:${time}:${uid}`;
    try {
        const call = async () => await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
        debounce(call(), 500);
    } catch (e) {
        Alert.alert(e.message);
    }
}


export const cmdSirenLearnStart = async (uid: string, selectedHubId: string, onResponse: (res: any) => any) => {
    const time = new Date().getTime().toString();
    const cmd = `siren learn start :${time}:${uid}`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}
// Read sirenID ABCDEF parameters and save them in reported->sirens->ABCDEF; ABCDEF is the siren ID
export const cmdSirenWirelessRead = async (uid: string, selectedHubId: string, detectorId: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `siren wireless read :${time}:${uid}`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}

export const cmdSirenTop = async (uid: string, selectedHubId: string, detectorId: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `siren stop :${time}:${uid}`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}

// The detector shall start an AntiMask processing procedure, here the tech guy does the work.
export const cmdDetParamsAntiMask = async (uid: string, selectedHubId: string, detectorId: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `det params antiMask ${detectorId}:${time}:${uid}`;
    try {
        const call = async () => writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
        debounce(call(), 300);
    } catch (e) {
        Alert.alert(e.message);
    }
}
