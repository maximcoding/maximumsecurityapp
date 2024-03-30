import {auth, database, messaging, storage} from "../../firebase.config";

import {UserProfile} from "../types/userProfile";
import {HubUnit} from "../store/devices.store";
import {Zone} from "../types/zone";
import {defaultPartition, SystemParamPartition} from "../types/systemParams";
import {UserRole} from "../types";
import {createExpirationTime, createRandom4DigitPinCode} from "../utils/expirationTime";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {ImageData} from "../types/imageData";
import {Detector} from "../types/detectors";
import {flatMap} from "../utils";
import {ID, incrementId} from "../utils/detector-utils";
import {ca} from "date-fns/locale";
import {Alert} from "react-native";
import firebase from "firebase/compat";
import UserCredential = firebase.auth.UserCredential;

export enum DBEventType {
    value = "value",
    childAdded = "child_added",
    childChanged = "child_changed",
    childMoved = "child_moved",
    childRemoved = "child_removed"
}

// Persistence is disabled by default when using Realtime Database
// database().setPersistenceEnabled(true);

// local persitance size - default is 10MB of disk space to cache data
// database().setPersistenceCacheSizeBytes(2000000); // 2MB

// force the Realtime Database SDK to go offline, which can be useful for testing
// await database().goOffline();

// going online
// await database().goOnline();

export const databaseRef = (path: string) => database().ref(path);
export const devices_id = (hubDeviceId: string) => `devices/${hubDeviceId}`;
export const devices_id_acl = (hubDeviceId: string) => `devices/${hubDeviceId}/acl`;
export const users_uid = (uid: any) => `users/${uid}`;
export const users_uid_acl = (uid: any) => `users/${uid}/acl`;
export const users_uid_acl_devices_id = (uid: any, hubDeviceId: string) => users_uid_acl(uid) + '/' + devices_id(hubDeviceId)
// One-time read
// https://rnfirebase.io/database/usage
export const readFirebase = async (path: string) => {
    // console.info(`[req][read] ${path}`);
    return databaseRef(path)
        .once('value')
        .then((response) => {
            // console.info(`[res][read] ${path} ${JSON.stringify(response.val())}`);
            return response.val();
        })
        .catch((err) => {
            throw err
        });

};
export const writeFirebase = async (path: string, objValue: any, onResponse?: (data: any) => any) => {

    const dbRef = databaseRef(path);
    console.info(`[req][write] ${path}`);
    if (onResponse) {
        const onValueAdd = dbRef.on(DBEventType.value, snapshot => {
            console.info(`[res][write] ${path}`, JSON.stringify(snapshot.val()));
            onResponse(snapshot.val());
            // stop listen
            return () => dbRef.off(DBEventType.value, onValueAdd);
        });
    }
    try {
        await dbRef.set(objValue);
    } catch (e) {
        throw e
    }
}
export const updateFirebase = async (path: string, objValue: any, onResponse?: (data: any) => any) => {
    const dbRef = databaseRef(path);

    // console.info(`[req][update] ${path}`);
    if (onResponse) {
        const onChildAdd = dbRef.on(DBEventType.childChanged, snapshot => {
            // console.info(`[res][update] ${path}`, snapshot.val());
            onResponse(snapshot.val());
            // stop listen
            return () => dbRef.off(DBEventType.childChanged, onChildAdd);
        });
    }
    try {
        await dbRef.update(objValue);
    } catch (e) {
        throw e;
    }
}
export const removeFirebase = async (path: string, onResponse?: (data: any) => any) => {
    const dbRef = databaseRef(path);
    if (onResponse) {
        const onChildAdd = dbRef.on(DBEventType.childRemoved, snapshot => {
            onResponse(snapshot.val());
            // stop listen
            return () => dbRef.off(DBEventType.childRemoved, onChildAdd);
        });
    }
    try {
        await dbRef.remove();
    } catch (e) {
        throw e;
    }
}

interface IApiService {
    getSounds: () => any;
    createUser: (uid: string, userProfile: UserProfile) => Promise<any>;
    updateUser: (uid: string, userProfile: UserProfile) => Promise<any>;
    getUser: (uid: string) => Promise<any>;
    checkHubDeviceExist: (uid: string, hubDeviceId: string) => Promise<any>;
    getArmedData: (hubDeviceId: string) => Promise<any>;

    // CRUD device owners / users
    // register owner by technician
    getDeviceUsers: (deviceId: string) => Promise<any>;
    registerOwner: (hubDeviceId: string, ownerUid: string) => Promise<any>;

    // CRUD user hubs
    // users/${uid}/acl/${hubDeviceId}
    getDevices: (item: any) => Promise<HubUnit[]>;
    getDevice: (id: string, deviceId: string) => Promise<any>;
    registerDevice: (uid: string, deviceId: string, userHub: HubUnit, hubName: string, onResponse?: any) => Promise<any>;
    updateHubDevice: (uid: string, deviceId: string, userHub: HubUnit) => Promise<any>;
    removeHubDevice: (uid: string, deviceId: string) => Promise<any>;


    // CRUD zones
    // devices/${deviceId}/desired/configs/zones/
    getZones: (devicesId: string) => any;
    addZone: (deviceId: string, zone: Zone) => Promise<Zone>;
    updateZone: (deviceId: string, zone: Zone) => any;
    deleteZone: (deviceId: string, zoneId: string) => any;

    // CRUD partitions
    // devices/${deviceId}/desired/configs/sysParams/partitions
    getPartitions: (deviceId: string) => any;
    addPartition: (deviceId: string, partition: SystemParamPartition) => Promise<SystemParamPartition>;
    updatePartition: (deviceId: string, partition: SystemParamPartition) => any;
    deletePartition: (deviceId: string, partitionId: string) => any;

    // upload & download images
    downloadImage: (uid: string, deviceId: string, zone: Zone) => any;
    uploadImage: (url: string, deviceId: string, zone: Zone, image: ImageData) => any;
    logDevice: (deviceId: string, userName: string) => void;

}


class ApiService implements IApiService {

    listeners: any = {} as any;

    constructor() {
    }

    logDevice = async (devide_id: string, userName: string) => {
        try {
            await writeFirebase(`devices/${devide_id}/desired/_logged`, userName);
        } catch (e) {
            console.log('_logged:', e);
        }
    }

    downloadImage = async (downloadPath: string) => {
        try {
            return await storage().ref(downloadPath).getDownloadURL();
        } catch (e) {
            throw e;
        }
    }

    uploadImage = async (uploadPath: string, fileUri: any) => {
        return storage().ref(uploadPath).putFile(fileUri);
    };


    sendPasswordResetEmail = async (email: string) => {
        try {
            return await auth().sendPasswordResetEmail(email);
        } catch (err) {
            throw err;
        } finally {
        }
    }
    verifyPasswordResetCode = async (code: string) => {
        try {
            return await auth().verifyPasswordResetCode(code);
        } catch (err) {
            throw err;
        } finally {
        }
    }
    confirmPasswordReset = async (code: string, newPassword: string) => {
        try {
            return await auth().confirmPasswordReset(code, newPassword);
        } catch (err) {
            throw err;
        } finally {
        }
    }
    getSounds = async () => {
        try {
            await readFirebase(`/sounds`);
        } catch (e) {
            throw e;
        }
    }

    // USER PROFILE
    getUser = async (uid: string): Promise<UserProfile> => {
        try {
            return await readFirebase(users_uid(uid))
        } catch (err) {
            throw err;
        } finally {
        }
    }
    createUser = async (uid: string, userProfile: UserProfile) => {
        try {
            return await writeFirebase(users_uid(uid), userProfile)
        } catch (err) {
            throw err;
        } finally {
        }
    }
    updateUser = async (uid: string, userProfile: UserProfile) => {
        try {
            return await updateFirebase(users_uid(uid), userProfile)
        } catch (err) {
            throw err;
        } finally {
        }
    }
    getDevices = async (uid: string) => {
        try {
            const res = await readFirebase(`/users/${uid}/acl/`);
            if (!res || !Object.keys(res)?.length) {
                return [];
            }
            return flatMap(res);
        } catch (err) {
            throw err;
        } finally {
        }
    }
    getDevice = async (uid: string, deviceId: string): Promise<HubUnit> => {
        try {
            return await readFirebase(`users/${uid}/acl/${deviceId}`);
        } catch (err) {
            throw err;
        } finally {
        }
    }

    getDeviceConfigs = async (uid: string, deviceId: string): Promise<HubUnit> => {
        try {
            return await readFirebase(`users/${uid}/acl/${deviceId}/desired/configs`);
        } catch (err) {
            throw err;
        } finally {
        }
    }
    registerDevice = async (uid: string, deviceId: string, hubDevice: HubUnit, name: string, onResponse?: any) => {
        const {role, code, expirationTime} = hubDevice;
        try {
            // hubDevice.role = UserRole.Technician;
            await writeFirebase(`users/${uid}/acl/${deviceId}`, {
                code: hubDevice.code,
                role: hubDevice.role,
                attempts: hubDevice.attempts,
                isLocked: hubDevice.isLocked
            }, onResponse);
            let addUserToDevice = hubDevice.role === UserRole.Technician;
            if (addUserToDevice) {
                await writeFirebase(`devices/${deviceId}/acl/${role}`, {code, expirationTime}, onResponse);
                if (name) {
                    await this.setDeviceInfo(deviceId, name);
                }
            }
        } catch (err) {
            const res = await removeFirebase(`users/${uid}/acl/${deviceId}`, onResponse);
            throw err;
        } finally {
        }
    }
    getDeviceUsers = async (deviceId: string): Promise<any> => {
        try {
            return await readFirebase(`devices/${deviceId}/acl/`);
        } catch (err) {
            throw err;
        } finally {
        }
    }
    registerOwner = async (deviceId: string, ownerUid: string) => {
        try {
            const object = {
                role: UserRole.Owner,
                expirationTime: createExpirationTime(),
                code: createRandom4DigitPinCode()
            }
            await writeFirebase(`devices/${deviceId}/acl/${ownerUid}`, object);
        } catch (err) {
            throw err
        } finally {
        }
    };

    registerOwnerDevice = async (deviceId, ownerUid: string) => {
        const object = {
            role: UserRole.Owner,
            expirationTime: createExpirationTime(),
            code: createRandom4DigitPinCode()
        }
        await writeFirebase(`devices/${deviceId}/acl/${ownerUid}`, object);
    };

    setDeviceInfo = async (deviceId: string, hubName: string) => {
        try {
            return await writeFirebase(`devices/${deviceId}/desired/info/name`, hubName);
        } catch (e) {
            throw e;
        }
    }
    getDeviceInfo = async (deviceId: string) => {
        try {
            return await readFirebase(`devices/${deviceId}/desired/info/name`);
        } catch (e) {
            throw e;
        }
    }
    updateHubDevice = async (uid: string, deviceId: string, hubDevice: HubUnit, onResponse?: any) => {
        const {code, expirationTime} = hubDevice;
        try {
            await updateFirebase(`devices/${deviceId}/acl/${hubDevice.role}`, {code, expirationTime}, onResponse);
            await updateFirebase(`users/${uid}/acl/${deviceId}`, hubDevice, onResponse);
        } catch (err) {
            throw err;
        }
    }
    removeHubDevice = async (uid: string, deviceId: string, onEvent?: any) => {
        try {
            await writeFirebase(`users/${uid}/acl/${deviceId}`, null, onEvent);
        } catch (err) {
            throw err;
        }
    }
    checkHubDeviceExist = async (uid: string, deviceId: string) => {
        const response = await readFirebase(`users/${uid}/acl/${deviceId}`).then(response => {
            const unitExists = response !== null;
            return unitExists;
        }).catch(err => {
            throw err;
        })
    }
    getArmedData = async (deviceId: string) => {
        try {
            return await readFirebase(`/${devices_id(deviceId)}/reported/configs/sysParams/arm`);
        } catch (err) {
            throw err
        } finally {
        }
    }

    /// DETECTORS
    addDetector = async (uid: string, deviceId: string, zoneId: number, detector: Detector) => {
        try {
            await writeFirebase(`devices/${deviceId}/desired/configs/zones/${zoneId}/detector`, detector)
        } catch (e) {
            throw e
        }
    }

    removeReportedDetectors = async (deviceId: string) => {
        const dbRef = await writeFirebase(`devices/${deviceId}/reported/detectors/`, null)
    }

    getZones = async (deviceId: string) => {
        try {
            const zonesObj = await readFirebase(`devices/${deviceId}/desired/configs/zones`);
            if (!zonesObj) {
                return [];
            }
            return Object.keys(zonesObj)?.reduce((res, id) => {
                if (!res) {
                    res = [];
                }
                if (id) {
                    res.push({id, ...zonesObj[id]});
                }
                return res;
            }, []).filter(obj => !!obj.detector);
        } catch (err) {
            throw err
        } finally {
        }
    }

    getReportedZones = async (deviceId: string) => {
        try {
            return await readFirebase(`devices/${deviceId}/reported/zones`);
        } catch (err) {
            throw err
        } finally {
        }
    }

    addZone = async (deviceId: string, zone: Zone) => {
        try {
            const zones = await this.getZones(deviceId);
            const zoneId = incrementId(zones);
            zone.name = zone.name || 'Zone ' + zoneId;
            await writeFirebase(`devices/${deviceId}/desired/configs/zones/${zoneId}`, zone);
            return {...zone, id: zoneId};
        } catch (err) {
            throw err
        } finally {
        }
    }
    updateZone = async (deviceId: string, zone: Zone) => {
        try {
            await updateFirebase(`devices/${deviceId}/desired/configs/zones/${ID(+zone.id)}`, zone);
        } catch (err) {
            throw err
        } finally {
        }
    }
    deleteZone = async (deviceId: string, zoneId: string) => {
        try {
            return await writeFirebase(`devices/${deviceId}/desired/configs/zones/${zoneId}`, null);
        } catch (err) {
            throw err
        } finally {
        }
    }

    // DEVICE PARTITIONS
    getPartitions = async (deviceId: string) => {
        try {
            const res = await readFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions`);
            if (!res || !Object.keys(res)?.length) {
                return [];
            }
            return flatMap(res)?.filter(obj => obj.name);
        } catch (err) {
            throw err
        } finally {
        }
    };
    addPartition = async (deviceId: string, part: SystemParamPartition) => {
        try {
            const partitions = await this.getPartitions(deviceId);
            const id = incrementId(partitions);
            const partition = part || defaultPartition(id || '1');
            await writeFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions/${id}`, partition);
            return {...partition, id};
        } catch (err) {
            throw err
        } finally {
        }
    };
    updatePartition = async (deviceId: string, partition: SystemParamPartition) => {
        try {
            await updateFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions/${partition.id}`, partition);
            return partition;
        } catch (err) {
            throw err
        } finally {
        }
    };

    deletePartition = async (deviceId: string, partitionId: string) => {
        try {
            await writeFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions/${partitionId}`, null);
        } catch (err) {
            throw err
        } finally {
        }
    }

    // ALERTS
    // USER HUB UNITS ( BE DEVICES )
    listenReportedAlerts = async (onResponse: (data: any, deviceId: string) => any) => {
        try {
            const data = await AsyncStorage.getItem('app-storage');
            const {state} = JSON.parse(data);
            const devices = state['devices'];
            if (!devices) {
                console.warn('no devices to listen');
                return;
            }
            const deviceIds = Object.keys(devices);
            deviceIds?.forEach(deviceId => {
                const dbRef = databaseRef(`devices/${deviceId}/reported/alerts/`)
                let listener = this.listeners[deviceId];
                // stop listen
                // if (listener) {
                //   dbRef.off(DBEventType.value, this.listeners[deviceId]);
                // }
                // listen
                this.listeners[deviceId] = dbRef.on(DBEventType.childChanged, snapshot => onResponse(snapshot.val(), deviceId));
            });
        } catch (e) {
            throw e
        }
    }
}


const apiService = new ApiService();
export const useApiService = () => apiService;

// TODO
// CRUD partitions
// devices/Test_123/desired/configs/sysParams/partitions

// CRUD ZONES
// devices/Test_123/desired/configs/zones


