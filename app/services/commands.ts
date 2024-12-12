import {writeFirebase} from "./api.service";
import {ID} from "../utils/detector-utils";
import {Alert} from "react-native";

const path = (hubId: string) => `devices/${hubId}/desired/cmd`;


// Upload current log to cloud storage Return: OK on success
export const logUpload = async (onResponse: any) => {
    const cmd = `log upload`;
    await writeFirebase(cmd, (res) => onResponse(res));
}

export const zoneLearnStart = async (uid: string, selectedHubId: string, onResponse: (res: any) => any) => {
    const time = new Date().getTime().toString();
    // await sirenLearnStart(uid, selectedHubId, onResponse);
    const cmd = `zone learn start :${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const fullArm = async (selectedHubId: string, pinCode: string, uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `full arm ${pinCode}:${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const fullDisarm = async (selectedHubId: string, pinCode: string, uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `full disarm ${pinCode}:${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const partArm = async (selectedHubId: string, partitionId: number, pinCode: string, uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `part arm ${ID(partitionId)} ${pinCode}:${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const partDisarm = async (selectedHubId: string, partitionId: number, pinCode: string, uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `part disarm ${ID(partitionId)} ${pinCode}:${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

// only if is Shabbat Mode is set to MANUAL or MANUAL_AND_AUTO
export const shabbatModeStart = async (selectedHubId: string, uid: string, onResponse: any) => {
    const time = new Date().getTime().toString();
    const cmd = `shabbat mode start:${time}:${uid}`;
    try {
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}

export const reportZones = async (selectedHubId: string, onResponse: (res: any) => any) => {
    const cmd = `report zones`;
    try {
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}

export const rssiTestStart = async (selectedHubId: string, detectorId: string, onResponse: any) => {
    const cmd = detectorId ? `rssi test ${detectorId}` : `rssi test all`;
    try {
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}

export const rssiTestStop = async (selectedHubId: string, onResponse: any) => {
    const cmd = `rssi test stop`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}


// write to desired->zones->XYZ->detector->ABCDEF->params
export const writeDetectorParams = async (selectedHubId: string, detectorId: string, onResponse: any) => {
    const cmd = `det params write ${detectorId}`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}

// read from reported->detectors->ABCDEF
export const readDetectorParams = async (selectedHubId: string, detectorId: string, onResponse: any) => {
    const cmd = `det params read ${detectorId}`
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const detectorLedON = async (selectedHubId: string, detectorId: string, onResponse: any) => {
    const cmd = `det params ledON ${detectorId}`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}


// Write siren parameters as in desired->configs->sirens->wireless->XY->parameters; where sirenID ABCDEF is defined to the siren.
export const sirenWirelessWrite = async (selectedHubId: string, detectorId: string, onResponse: any) => {
    const cmd = `siren wireless write ${detectorId}`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}


export const sirenLearnStart = async (uid: string, selectedHubId: string, onResponse: (res: any) => any) => {
    const time = new Date().getTime().toString();
    const cmd = `siren learn start :${time}:${uid}`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}

// Read sirenID ABCDEF parameters and save them in reported->sirens->ABCDEF; ABCDEF is the siren ID
export const sirenWirelessRead = async (selectedHubId: string, detectorId: string, onResponse: any) => {
    const cmd = `siren wireless read ${detectorId}`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}

export const sirenTop = async (selectedHubId: string, detectorId: string, onResponse: any) => {
    const cmd = `siren stop`;
    try {
        await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}

// The detector shall start an AntiMask processing procedure, here the tech guy does the work.
export const startAntiMask = async (selectedHubId: string, detectorId: string, onResponse: any) => {
    const cmd = `det params antiMask ${detectorId}`;
    try {
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
    } catch (e) {
        Alert.alert(e.message);
    }
}
