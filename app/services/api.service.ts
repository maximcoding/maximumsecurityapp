import {auth, database, storage, functions} from "../../firebase.config";

import {UserProfile} from "../types/userProfile";
import {HubUnit} from "../store/devices.store";
import {Zone} from "../types/zone";
import {AutoArmSet, defaultPartition, SystemParamPartition} from "../types/systemParams";
import {UserRole} from "../types";
import {ImageData} from "../types/imageData";
import {Detector} from "../types/detectors";
import {flatMap} from "../utils";
import {ID, ID_SMALL, incrementId} from "../utils/detector-utils";
import {ShabbatMode} from "../screens/HubSettings/ShabbatMode.tsx";
import {Alert} from "react-native";
import debounce from "../utils/debounce.ts";
import {TimersReportDelay} from "../types/timersReportDelay.ts";
import {SystemEvent} from "../types/sysResponse.ts";
import {SirenWireless} from "../types/sirens.ts";

export enum DBEventType {
    value = "value",
    childAdded = "child_added",
    childChanged = "child_changed",
    childMoved = "child_moved",
    childRemoved = "child_removed"
}

export enum HubFactoryResetMode {
    FullReset = 1,
    ResetWithoutZones = 2
}

// Persistence is disabled by default when using Realtime Database
// database().setPersistenceEnabled(true);

// local-notifications persitance size - default is 10MB of disk space to cache data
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

const hub_shabbat = (hubId: string) => `devices/${hubId}/desired/configs/sysParams/shabbat`;
// One-time read
// https://rnfirebase.io/database/usage

export const readFirebase = async (path: string) => {
    if (__DEV__) {
        console.info(`[req][read] ${path}`);
    }
    console.log('path', path);
    try {
        const res = await databaseRef(path).once('value');
        return res.val();
    } catch (e) {
        console.error(`[error][read] ${path}:`, e);
        throw e;
    }
};

export const writeFirebase = async (path: string, objValue: any, onResponse?: (data: any) => any) => {
    const dbRef = databaseRef(path);

    if (onResponse) {
        const onValueAdd = dbRef.on(DBEventType.value, snapshot => {
            console.info(`[res][write] ${path}`, JSON.stringify(snapshot.val()));
            onResponse(snapshot.val());
            // Detach the listener after response
            dbRef.off(DBEventType.value, onValueAdd);
        });
    }

    try {
        await dbRef.set(objValue);
    } catch (e) {
        throw e;
    }
};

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
    getReportedConfigSysParams: (hubDeviceId: string) => Promise<any>;
    // CRUD device owners / users
    // register owner by technician
    getDeviceAcl: (deviceId: string) => Promise<any>;
    addUserToHub: (hubId: string, role: UserRole, userUID: string, code: number) => Promise<any>;
    setDeviceName: (uid: string, hubId: string, name: string) => Promise<any>;
    getDeviceName: (uid: string, hubId: string) => Promise<any>;

    // CRUD user hubs
    // users/${uid}/acl/${hubDeviceId}
    getUserDevices: (item: any) => Promise<HubUnit[]>;
    getUserDevice: (id: string, deviceId: string) => Promise<any>;
    registerDevice: (uid: string, deviceId: string, userHub: HubUnit, hubName: string, onResponse?: any) => Promise<any>;
    updateHubDevice: (uid: string, deviceId: string, userHub: HubUnit) => Promise<any>;
    removeHubDevice: (uid: string, deviceId: string) => Promise<any>;


    // CRUD zones
    // devices/${deviceId}/desired/configs/zones/
    getZones: (devicesId: string) => any;
    addZone: (deviceId: string, zone: Zone) => any;
    updateZone: (deviceId: string, zone: Zone) => any;
    removeZone: (deviceId: string, zoneId: string) => any;

    // CRUD partitions
    // devices/${deviceId}/desired/configs/sysParams/partitions
    getPartitions: (deviceId: string) => any;
    addPartition: (deviceId: string, partition: SystemParamPartition) => any;
    updatePartition: (deviceId: string, partition: SystemParamPartition) => any;
    deletePartition: (deviceId: string, partitionId: string) => any;

    // upload & download images
    downloadImage: (uid: string, deviceId: string, zone: Zone) => any;
    uploadImage: (url: string, deviceId: string, zone: Zone, image: ImageData) => any;
    logDevice: (deviceId: string, userName: string) => void;
    updateUserExpiration: (hubId: string, userUID: string, expirationTime: number) => void;

}


class ApiService implements IApiService {

    listeners: any = {} as any;

    constructor() {
    }

    logDevice = async (hubId: string, userName: string) => {
        try {
            await writeFirebase(`devices/${hubId}/desired/_logged`, userName);
        } catch (e) {
            throw e;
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
        console.log('uploadPath', uploadPath);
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

    searchUserByEmail = async (hubID: string, email: string) => {
        try {
            if (!auth().currentUser) {
                throw new Error('User must be authenticated to perform this action');
            }
            const result = await functions().httpsCallable('findUserByEmail')({
                hubID,
                email: email?.trim()?.toLowerCase()
            });
            return result.data['user'];
        } catch (error) {
            console.error('searchUserByEmail err: ', error);
            throw error;
        }


    }

    isFirebaseUserExist = async () => {
        try {
            return await functions().httpsCallable('isFirebaseUserExist')(null);
        } catch (error) {
            console.error('isAuthenticated err: ', error);
            throw error;
        }
    }
    factoryResetHub = async (hubID: string, mode: HubFactoryResetMode) => {
        try {
            if (!auth().currentUser) {
                throw new Error('User must be authenticated to perform this action');
            }
            const result = await functions().httpsCallable('factoryResetHub')({
                hubID,
                mode
            });
            return result.data['user'];
        } catch (error) {
            console.error('factoryResetHub err: ', error);
            throw error;
        }
    }

    getUsersByHubID = async (hubId: string) => {
        try {
            if (!auth().currentUser) {
                throw new Error('User must be authenticated to perform this action');
            }
            const res = await functions().httpsCallable('getUsersByHubID')({devID: hubId});
            return res.data['users'];
        } catch (error) {
            Alert.alert('getUsersByHubID', error.message);
            throw error;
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
    getUserDevices = async (uid: string) => {
        try {
            const userDevices = await readFirebase(`users/${uid}/acl/`);
            if (!userDevices || !Object.keys(userDevices)?.length) {
                return [];
            }
            const hubList = flatMap(userDevices);
            const hubsWithStatuses = await Promise.all(hubList?.map(async (hub) => {
                const status = await this.getHubConnectionStatus(hub.id);
                hub = {...hub, status};
                return hub;
            }));
            return hubsWithStatuses;
        } catch (err) {
            throw err;
        } finally {
        }
    }

    saveUserName = async (uid: string, hubId: string, selectedUid: string, username: string) => {
        try {
            await writeFirebase(`users/${uid}/acl/${hubId}/usernames/${selectedUid}/username`, username);
        } catch (err) {
            throw err;
        } finally {
        }
    }

    getUserName = async (uid: string, hubId: string, selectedUid: string) => {
        try {
            return await readFirebase(`users/${uid}/acl/${hubId}/usernames/${selectedUid}`);
        } catch (err) {
            throw err;
        } finally {
        }
    }
    getUserDevice = async (uid: string, deviceId: string): Promise<HubUnit> => {
        try {
            return await readFirebase(`users/${uid}/acl/${deviceId}`);
        } catch (err) {
            throw err;
        } finally {
        }
    }

    getHubAlerts = async (uid: string, deviceId: string): Promise<any> => {
        try {
            return await readFirebase(`users/${uid}/alerts/${deviceId}`);
        } catch (err) {
            throw err;
        } finally {
        }
    }

    getHubConnectionStatus = async (hubId: string) => {
        try {
            return await readFirebase(`devices/${hubId}/_cf`);
        } catch (err) {
            console.log(err.message);
            Alert.alert(hubId, err.message);
        } finally {
        }
    }

    registerDevice = async (uid: string, deviceId: string, hubDevice: HubUnit, name: string, userUID: string, onResponse?: any) => {
        const {code, expirationTime} = hubDevice;
        try {
            await writeFirebase(`users/${uid}/acl/${deviceId}`, {
                code: hubDevice.code,
                role: UserRole.Technician,
                attempts: hubDevice.attempts,
                isLocked: hubDevice.isLocked
            }, onResponse);
            // switch (hubDevice.role) {
            //     case UserRole.Technician:
            await writeFirebase(`devices/${deviceId}/acl/${UserRole.Technician}`, {
                code,
                expirationTime: +expirationTime
            }, onResponse);
            // break;
            // case UserRole.Owner:
            // case UserRole.Operator:
            //     await updateFirebase(`devices/${deviceId}/acl/${userUID}/`, {code, role}, onResponse);
            //     break;
            // }
            if (name) {
                await this.setDeviceName(uid, deviceId, name);
            }
        } catch (err) {
            const res = await removeFirebase(`users/${uid}/acl/${deviceId}`, onResponse);
            throw err;
        } finally {
        }
    }
    getDeviceAcl = async (deviceId: string): Promise<any> => {
        try {
            return await readFirebase(`devices/${deviceId}/acl/`);
        } catch (err) {
            throw err;
        } finally {
        }
    }

    getHubsDesired = async (deviceId: string): Promise<any> => {
        try {
            return await readFirebase(`devices/${deviceId}/desired`);
        } catch (err) {
            throw err;
        } finally {
        }
    }

    getHubsReported = async (deviceId: string): Promise<any> => {
        try {
            return await readFirebase(`devices/${deviceId}/reported`);
        } catch (err) {
            throw err;
        } finally {
        }
    }

    updateTechCode = async (hubId: string, uid: string, code: number) => {
        try {
            // WORKS OK
            await writeFirebase(`devices/${hubId}/acl/tech/code/`, code);

            // NOT WORKING !!
            await writeFirebase(`users/${uid}/acl/${hubId}/code/`, code);
            // It adds technician uid to hub , instead update the technician code in users !!
            // try manually update technician code in users , see -> entry added with UID added to hub ( SHOULD NOT HAPPEN )
        } catch (err) {
            throw err
        } finally {
        }
    };

    updateUserCode = async (uid: string, hubId: string, code: number) => {
        try {
            await writeFirebase(`devices/${hubId}/acl/${uid}/code/`, code);
            // await updateFirebase(`users/${uid}/acl/${hubId}/code`, code);
        } catch (err) {
            throw err
        } finally {
        }
    };
    updateUserExpiration = async (hubId: string, userUID: string, expirationTime: number) => {
        try {
            await writeFirebase(`devices/${hubId}/acl/${userUID}/expirationTime/`, +expirationTime);
            // await writeFirebase(`users/${userUID}/acl/${hubId}/expirationTime/`, +expirationTime);
        } catch (err) {
            throw err
        } finally {
        }
    };

    updateTechExpiration = async (hubId: string, expirationTime: number) => {
        try {
            await writeFirebase(`devices/${hubId}/acl/tech/expirationTime`, expirationTime);
        } catch (err) {
            throw err
        } finally {
        }
    };
    getUserFromHub = async (hubId: string, userUID: string) => {
        if (userUID === UserRole.Technician) {
            console.log('Technician', userUID);
        }
        try {
            return await readFirebase(`devices/${hubId}/acl/${userUID}/`);
        } catch (err) {
            throw err
        } finally {
        }
    };
    getTechFromHub = async (hubId: string) => {
        try {
            return await readFirebase(`devices/${hubId}/acl/${UserRole.Technician}`);
        } catch (err) {
            throw err
        } finally {
        }
    };

    removeUserFromHub = async (hubId: string, userUID: string) => {
        try {
            return await removeFirebase(`devices/${hubId}/acl/${userUID}`);
        } catch (err) {
            throw err
        } finally {
        }
    };

    // no permissions for others
    getUserFromUsers = async (userUID: string) => {
        try {
            return await readFirebase(`users/${userUID}`);
        } catch (err) {
            throw err
        } finally {
        }
    };
    getUserAclFromUsers = async (hubId: string, userUID: string) => {
        try {
            return await readFirebase(`users/${userUID}/acl/${hubId}/`);
        } catch (err) {
            throw err
        } finally {
        }
    };


    setDeviceInfo = async (deviceId: string, hubName: string) => {
        try {
            return await writeFirebase(`devices/${deviceId}/desired/info/name`, hubName);
        } catch (e) {
            throw e;
        }
    }


    removeFCMFromUser = async (uid: string) => {
        try {
            return await writeFirebase(`users/${uid}/fcmTokens/`, null);
        } catch (e) {
            throw e;
        }
    }
    setDeviceName = async (uid: string, deviceId: string, hubName: string) => {
        try {
            return await writeFirebase(`users/${uid}/acl/${deviceId}/name`, hubName);
        } catch (e) {
            throw e;
        }
    }

    getDeviceName = async (uid: string, deviceId: string) => {
        try {
            return await readFirebase(`users/${uid}/acl/${deviceId}/name`);
        } catch (e) {
            throw e;
        }
    }
    updateHubDevice = async (uid: string, deviceId: string, hubDevice: Partial<HubUnit>, onResponse?: any) => {
        const {code, expirationTime} = hubDevice;
        try {
            await updateFirebase(`devices/${deviceId}/acl/${hubDevice.role}`, {
                code,
                expirationTime: +expirationTime
            }, onResponse);
            await updateFirebase(`users/${uid}/acl/${deviceId}`, hubDevice, onResponse);
        } catch (err) {
            throw err;
        }
    }
    removeHubDevice = async (uid: string, deviceId: string) => {
        try {
            const res = await functions().httpsCallable('removeMeFromHub')({devID: deviceId});
            await removeFirebase(`users/${uid}/acl/${deviceId}`, null);
            // await removeFirebase(`devices/${deviceId}/acl/${uid}`, null);
        } catch (err) {
            throw err;
        }
    }
    checkHubDeviceExist = async (uid: string, deviceId: string) => {
        try {
            const response = await readFirebase(`users/${uid}/acl/${deviceId}`);
            return response !== null;
        } catch (err) {
            throw err;
        }
    }
    getArmedData = async (deviceId: string) => {
        try {
            return await readFirebase(`/${devices_id(deviceId)}/reported/configs/sysParams/arm`);
        } catch (err) {
            throw err
        } finally {
        }
    }
    getReportedConfigSysParams = async (deviceId: string) => {
        try {
            return await readFirebase(`/${devices_id(deviceId)}/reported/configs/sysParams`);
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

    getZone = async (deviceId: string, zoneId: string) => {
        try {
            return await readFirebase(`devices/${deviceId}/desired/configs/zones/${ID(+zoneId)}`);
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

    getReportedInfo = async (deviceId: string) => {
        try {
            return await readFirebase(`devices/${deviceId}/reported/info`);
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
            const done = await writeFirebase(`devices/${deviceId}/desired/configs/zones/${zoneId}`, zone);
            return {...zone, id: zoneId};
        } catch (err) {
            throw err
        } finally {
        }
    }
    updateZone = async (deviceId: string, zone: Zone) => {
        try {
            const call = async () => updateFirebase(`devices/${deviceId}/desired/configs/zones/${ID(+zone.id)}`, zone);
            debounce(await call(), 300);
        } catch (err) {
            throw err
        } finally {
        }
    }

    getSirensWireless = async (deviceId: string) => {
        try {
            const sirensObj = await readFirebase(`devices/${deviceId}/desired/configs/sirens/wireless`);
            if (!sirensObj) {
                return [];
            }
            return Object.keys(sirensObj)?.reduce((res, id) => {
                if (!res) {
                    res = [];
                }
                if (id) {
                    res.push({id, ...sirensObj[id]});
                }
                return res;
            }, []).filter(obj => !!obj.sirenID);
        } catch (err) {
            throw err
        } finally {
        }
    }
    addSirenWireless = async (deviceId: string, siren: SirenWireless) => {
        try {
            const sirens = await this.getSirensWireless(deviceId);
            const sirenId = incrementId(sirens);
            await writeFirebase(`devices/${deviceId}/desired/configs/sirens/wireless/${sirenId}`, siren);
            return {...siren, id: sirenId} as SirenWireless;
        } catch (err) {
            throw err
        } finally {
        }
    }
    updateSireWireless = async (deviceId: string, siren: SirenWireless) => {
        try {
            if (siren.id === 'NaN') {
                return;
            }
            const call = async () => updateFirebase(`devices/${deviceId}/desired/configs/sirens/wireless/${ID(+siren.id)}`, siren);
            debounce(await call(), 300);
        } catch (err) {
            throw err
        } finally {
        }
    }

    removeSiren = async (deviceId: string, siren: SirenWireless) => {
        try {
            const call = async () => removeFirebase(`devices/${deviceId}/desired/configs/sirens/wireless/${ID(+siren.id)}`);
            debounce(await call(), 300);
        } catch (err) {
            throw err
        } finally {
        }
    }

    getDetectorParams = async (deviceId: string, zoneId: string) => {
        try {
            return await readFirebase(`devices/${deviceId}/desired/configs/zones/${ID(+zoneId)}/detector`);
        } catch (err) {
            Alert.alert(err.message);
        } finally {
        }
    }
    saveDetectorParams = async (deviceId: string, zoneId: string, detectorId: string, params: string) => {
        try {
            await updateFirebase(`devices/${deviceId}/desired/configs/zones/${ID(+zoneId)}/detector`, {params: params});
        } catch (err) {
            Alert.alert(err.message);
        } finally {
        }
    }

    removeZone = async (deviceId: string, zoneId: string) => {
        try {
            const removedZoneId = ID(+zoneId);
            const done = await removeFirebase(`devices/${deviceId}/desired/configs/zones/${removedZoneId}`, null);
            await this._cleanPartitionsAfterZoneRemoved(deviceId, removedZoneId as string);
            return done;
        } catch (err) {
            throw err
        } finally {
        }
    }

    _cleanPartitionsAfterZoneRemoved = async (deviceId: string, removedZoneId: string) => {
        const response = await readFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions`);
        const partitions = Object.values(response).filter(obj => !!obj);
        partitions.forEach((partition: SystemParamPartition) => {
            let zonesStr = partition.zones;
            if (zonesStr.includes(removedZoneId)) {
                zonesStr = zonesStr.replace(`${removedZoneId}`, '');
                const zones = zonesStr.split(',').filter(Boolean).map(Number).map(ID)?.toString();
                partition = {...partition, zones: zones};
                this.updatePartition(deviceId, partition)
            }
        });
    }

    // DEVICE PARTITIONS
    getPartitions = async (hubId: string) => {
        try {
            const res = await readFirebase(`devices/${hubId}/desired/configs/sysParams/partitions`);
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
            const nextId = incrementId(partitions);
            const id = ID(+nextId) || '001';
            const partition = part || defaultPartition(id as any);
            if (isNaN(+nextId)) {
                Alert.alert('Error', 'No more partitions available');
                return;
            }
            await writeFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions/${id}`, partition);
            return {...partition, id};
        } catch (err) {
            throw err
        } finally {
        }
    };
    updatePartition = async (deviceId: string, partition: SystemParamPartition) => {
        try {
            await updateFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions/${ID(+partition.id)}`, partition);
            return partition;
        } catch (err) {
            throw err
        } finally {
        }
    };

    deletePartition = async (deviceId: string, partitionId: string) => {
        try {
            await writeFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions/${ID(+partitionId)}`, null);
        } catch (err) {
            throw err
        } finally {
        }
    }

    getSysParams = async (hubId: string) => {
        try {
            return readFirebase(`devices/${hubId}/desired/configs/sysParams`)
        } catch (err) {
            throw err
        }
    }

    updateShabbatMode = async (hubId: string, mode: ShabbatMode) => {
        try {
            return writeFirebase(`${hub_shabbat(hubId)}/mode`, mode);
        } catch (err) {
            throw err
        }
    }

    updateShabbatAutoArm = async (hubId: string, id: string, data: AutoArmSet) => {
        try {
            return writeFirebase(`${hub_shabbat(hubId)}/autoArmSets/${ID_SMALL(+id)}/`, data);
        } catch (err) {
            throw err
        }
    }

    updateFullSleepZones = async (hubId: string, fullSleepZones: string) => {
        try {
            return writeFirebase(`${hub_shabbat(hubId)}/fullSleepZones`, fullSleepZones)
        } catch (err) {
            throw err
        }
    }
    updatePartialSleepZones = async (hubId: string, partialSleepZones: string) => {
        try {
            return writeFirebase(`${hub_shabbat(hubId)}/partialSleepZones`, partialSleepZones)
        } catch (err) {
            throw err
        }
    }

    setConfigTimersReportDelay = async (deviceId: string, reportDelay: TimersReportDelay) => {
        try {
            await updateFirebase(`devices/${deviceId}/desired/configs/timers`, {reportDelay});
        } catch (err) {
            Alert.alert(err.message);
        } finally {
        }
    }

    getConfigTimersReportDelay = async (deviceId: string) => {
        try {
            return await readFirebase(`devices/${deviceId}/desired/configs/timers/reportDelay`) as TimersReportDelay;
        } catch (err) {
            Alert.alert(err.message);
        } finally {
        }
    }

    setSchedulers = async (deviceId: string, disableTroubleInAutoArm: number) => {
        try {
            await writeFirebase(`devices/${deviceId}/desired/configs/sysParams/disableTroubleInAutoArm/`, disableTroubleInAutoArm);
        } catch (err) {
            Alert.alert(err.message);
        } finally {
        }
    }

    getSchedulers = async (deviceId: string) => {
        try {
            await readFirebase(`devices/${deviceId}/desired/configs/sysParams/disableTroubleInAutoArm`);
        } catch (err) {
            Alert.alert(err.message);
        } finally {
        }
    }

    setSysRespSysEvent = async (deviceId: string, systemEvent: SystemEvent) => {
        try {
            await writeFirebase(`devices/${deviceId}/desired/configs/sysResp/sysEve`, systemEvent);
        } catch (err) {
            Alert.alert(err.message);
        } finally {
        }
    }

    getSysRespSysEvent = async (deviceId: string) => {
        try {
            return await readFirebase(`devices/${deviceId}/desired/configs/sysResp/sysEve`) as SystemEvent;
        } catch (err) {
            Alert.alert(err.message);
        } finally {
        }
    }

    checkUserCode = async (hubID: string, code: number) => {
        try {
            const res = await functions().httpsCallable('checkUserCode')({hubID, code});
            return res?.data['code'];
        } catch (err) {
            throw err;
        }
    }

    changeUserAccess = async (hubID: string, uid: string, role: UserRole, code: number, expirationTime: any) => {
        try {
            const res = await functions().httpsCallable('changeUserAccess')({hubID, uid, code, role, expirationTime});
            return res;
        } catch (err) {
            throw err;
        }
    }

    addUserToHub = async (hubId: string, role: UserRole, uid: string, code: number) => {
        try {
            const object = {
                hubId: hubId,
                uid: uid,
                code: code,
                role: role,
                expirationTime: 0
            }
            const res = await functions().httpsCallable('addUserToHub')(object);
            // await writeFirebase(`devices/${hubId}/acl/${userUID}`, object);
        } catch (err) {
            throw err
        } finally {
        }
    };

}


const apiService = new ApiService();
export const useApiService = () => apiService;


