import {writeFirebase} from "./api.service";
import {ID} from "../utils/detector-utils";

const path = (hubId: string) => `devices/${hubId}/desired/cmd`;

export const zoneLearnStart = async (uid: string, selectedHubId: string, onResponse: (res: any) => any) => {
    const time = new Date().getTime().toString();
    // await sirenLearnStart(uid, selectedHubId, onResponse);
    const cmd = `zone learn start :${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const sirenLearnStart = async (uid: string, selectedHubId: string, onResponse: (res: any) => any) => {
    const time = new Date().getTime().toString();
    const cmd = `siren learn start :${time}:${uid}`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const reportZones = async (selectedHubId: string, onResponse: (res: any) => any) => {
    const cmd = `report zones`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const rssiTestStart = async (selectedHubId: string, detectorId: string, onResponse: any) => {
    const cmd = detectorId ? `rssi test ${detectorId}` : `rssi test all`;
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}

export const rssiTestStop = async (selectedHubId: string, onResponse: any) => {
    const cmd = `rssi test stop`;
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
    await writeFirebase(path(selectedHubId), cmd, (res) => onResponse(res));
}


