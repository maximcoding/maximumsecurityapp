import {auth, database, messaging, storage} from "../../firebase.config";
//
import {UserProfile} from "../types/userProfile";
import {UserDevice} from "../store/devices.store";
import {Zone} from "../types/zone";
import {SystemParamPartition} from "../types/systemParams";
import {UserRole} from "../types";
import {createExpirationTime, createRandom4DigitPinCode} from "../utils/expirationTime";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {ImageData} from "../types/imageData";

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
export const devices_id = (deviceId: string) => `devices/${deviceId}`;
export const devices_id_acl = (deviceId: string) => `devices/${deviceId}/acl`;
export const users_uid = (uid: any) => `users/${uid}`;
export const users_uid_acl = (uid: any) => `users/${uid}/acl`;
export const users_uid_acl_devices_id = (uid: any, deviceId: string) => users_uid_acl(uid) + '/' + devices_id(deviceId)

// One-time read
// https://rnfirebase.io/database/usage
export const readFirebase = async (path: string) => {
  return databaseRef(path)
    .once('value')
    .then((response) => response.val())
    .catch((err) => {
      throw err;
    });
};
export const writeFirebase = async (path: string, objValue: any, onResponse?: (data: any) => any) => {
  const dbRef = databaseRef(path);
  console.log('writing to path: ', path);
  if (onResponse) {
    const onChildAdd = dbRef.on(DBEventType.value, snapshot => {
      console.log(path + ' => response :', snapshot.val());
      onResponse(snapshot.val());
      // stop listen
      return () => dbRef.off(DBEventType.value, onChildAdd);
    });
  }
  // update
  await dbRef.set(objValue);
}
export const updateFirebase = async (path: string, objValue: any, onResponse?: (data: any) => any) => {

  const dbRef = databaseRef(path);

  if (onResponse) {
    const onChildAdd = dbRef.on(DBEventType.childChanged, snapshot => {
      onResponse(snapshot.val());
      // stop listen
      return () => dbRef.off(DBEventType.childChanged, onChildAdd);
    });
  }
  // update
  await dbRef.update(objValue);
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
  // remove
  await dbRef.remove();
}

interface IApiService {
  signInWithEmailAndPassword: (email: string, password: string) => Promise<any>;
  createUserWithEmailAndPassword: (email: string, password: string) => Promise<any>;
  getSounds: () => any;
  createUser: (uid: string, userProfile: UserProfile) => Promise<any>;
  updateUser: (uid: string, userProfile: UserProfile) => Promise<any>;
  getUser: (uid: string) => Promise<any>;
  getMessagingToken: () => Promise<any>;
  checkUserDeviceExist: (uid: string, deviceId: string) => Promise<any>;
  getArmedData: (deviceId: string) => Promise<any>;

  // register owner by technician
  registerOwner: (deviceId: string, ownerUid: string) => Promise<any>;

  // CRUD user devices
  // users/${uid}/acl/${deviceId}
  getDevices: (item: any) => Promise<any>;
  getUserDevice: (id: string, deviceId: string) => Promise<any>;
  registerDevice: (uid: string, deviceId: string, userDevice: UserDevice) => Promise<any>;
  updateUserDevice: (uid: string, deviceId: string, userDevice: UserDevice) => Promise<any>;
  removeDevice: (uid: string, deviceId: string) => Promise<any>;

  // CRUD zones
  // devices/${deviceId}/desired/configs/zones/
  getZones: (devicesId: string) => any;
  addZone: (deviceId: string, zone: Zone) => any;
  updateZone: (deviceId: string, zone: Zone) => any;
  deleteZone: (deviceId: string, zoneId: string) => any;

  // CRUD partitions
  // devices/${deviceId}/desired/configs/sysParams/partitions
  getPartitions: (devicesId: string) => any;
  addPartition: (deviceId: string, partition: SystemParamPartition) => any;
  updatePartition: (deviceId: string, partition: SystemParamPartition) => any;
  deletePartition: (deviceId: string, partitionId: string) => any;

  // upload & download images
  downloadUserImage: (uid: string, url: string, image: any) => any;
  uploadUserImage: (uid: string, url: string, image: ImageData) => any;
  downloadDeviceImage: (uid: string, deviceId: string, image: string) => any;
  uploadDeviceImage: (url: string, deviceId: string, image: ImageData) => any;
}


class ApiService implements IApiService {

  listeners: any = {} as any;

  constructor() {
  }

  downloadUserImage = async (uid: string, imageName: string) => {
    return storage().ref(`images/users/${uid}/${imageName}`).getDownloadURL();
  }

  uploadUserImage = async (uid: string, image) => {
    return storage().ref(`/images/users/${uid}/${image.fileName}`).putFile(image.uri);
  }

  downloadDeviceImage = async (uid: string, deviceId: string, fileName) => {
    return await storage().ref(`images/devices/${deviceId}/${fileName}`).getDownloadURL();
  }

  uploadDeviceImage = async (uid: string, deviceId: string, image) => {
    return storage().ref(`/images/devices/${deviceId}/${uid}/${image.fileName}`).putFile(image.uri);
  };

  signInWithEmailAndPassword = async (email: string, password: string) => {
    try {
      return await auth().signInWithEmailAndPassword(email, password);
    } catch (err) {
      throw err;
    } finally {
    }
  }
  createUserWithEmailAndPassword = async (email: string, password: string) => {
    try {
      return await auth().createUserWithEmailAndPassword(email, password);
    } catch (err) {
      throw err
    } finally {
    }
  }
  getSounds = async () => await readFirebase(`/sounds`);
  getMessagingToken = async () => messaging().getToken();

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

  // USER DEVICES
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
        console.log('listen deviceId: ', deviceId);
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
      console.log('listenDevices error : ', e);
    }
  }
  getDevices = async (uid: string) => {
    try {
      return await readFirebase(`/users/${uid}/acl/`);
    } catch (err) {
      throw err;
    } finally {
    }
  }
  getUserDevice = async (uid: string, deviceId: string): Promise<UserDevice> => {
    try {
      return await readFirebase(`users/${uid}/acl/${deviceId}`);
    } catch (err) {
      throw err;
    } finally {
    }
  }
  registerDevice = async (uid: string, deviceId: string, userDevice: UserDevice, onResponse?: any) => {
    const {role, code, expirationTime} = userDevice;
    try {
      // userDevice.role = UserRole.Technician;
      await writeFirebase(`users/${uid}/acl/${deviceId}`, userDevice, onResponse);
      let addUserToDevice = userDevice.role === UserRole.Technician;
      if (addUserToDevice) {
        await writeFirebase(`devices/${deviceId}/acl/${role}`, {code, expirationTime}, onResponse);
      }
    } catch (err) {
      const res = await removeFirebase(`users/${uid}/acl/${deviceId}`, onResponse);
      console.log('registerDevice err', err);
      throw err;
    } finally {
    }
  }
  updateUserDevice = async (uid: string, deviceId: string, userDevice: UserDevice, onResponse?: any) => {
    const {code, expirationTime} = userDevice;
    try {
      await updateFirebase(`devices/${deviceId}/acl/${userDevice.role}`, {code, expirationTime}, onResponse);
      await updateFirebase(`users/${uid}/acl/${deviceId}`, userDevice, onResponse);
    } catch (err) {
      throw err;
    } finally {
    }
  }
  removeDevice = async (uid: string, deviceId: string, onEvent?: any) => {
    try {
      await writeFirebase(users_uid_acl_devices_id(uid, deviceId), null, onEvent);
      await writeFirebase(devices_id(deviceId), null, onEvent);
    } catch (err) {
      throw err;
    } finally {
    }
  }
  checkUserDeviceExist = async (uid: string, deviceId: string) => {
    try {
      const response = await readFirebase(`users/${uid}/acl/${deviceId}`)
      const unitExists = response !== null;
      console.log('user device exist already exist: ');
      return unitExists;
    } catch (err) {
      throw err
    } finally {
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

  /// DEVICE ZONES
  getZones = async (deviceId: string) => {
    try {
      return await readFirebase(`devices/${deviceId}/desired/configs/zones`);
    } catch (err) {
      throw err
    } finally {
    }
  }
  addZone = async (deviceId: string, zone: Zone) => {
    try {
      return await writeFirebase(`devices/${deviceId}/desired/configs/zones/`, zone);
    } catch (err) {
      throw err
    } finally {
    }
  }
  updateZone = async (deviceId: string, zone: Zone) => {
    try {
      return await updateFirebase(`devices/${deviceId}/desired/configs/zones/`, zone);
    } catch (err) {
      throw err
    } finally {
    }
  }
  deleteZone = async (deviceId: string, zoneId: string) => {
    try {
      return await removeFirebase(`devices/${deviceId}/desired/configs/zones/${zoneId}`);
    } catch (err) {
      throw err
    } finally {
    }
  }

  // DEVICE PARTITIONS
  getPartitions = async (deviceId: string) => {
    try {
      return await readFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions`);
    } catch (err) {
      throw err
    } finally {
    }
  };
  addPartition = async (deviceId: string, partition: SystemParamPartition) => {
    try {
      return await writeFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions/`, partition);
    } catch (err) {
      throw err
    } finally {
    }
  };
  updatePartition = async (deviceId: string, partition: SystemParamPartition) => {
    try {
      return await updateFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions/`, partition);
    } catch (err) {
      throw err
    } finally {
    }
  };
  deletePartition = async (deviceId: string, partitionId: string) => {
    try {
      return await removeFirebase(`devices/${deviceId}/desired/configs/sysParams/partitions/${partitionId}`);
    } catch (err) {
      throw err
    } finally {
    }
  }
  registerOwnerDevice = async (deviceId, ownerUid: string) => {
    const object = {
      role: UserRole.Owner,
      expirationTime: createExpirationTime(),
      code: createRandom4DigitPinCode()
    }
    await writeFirebase(`devices/${deviceId}/acl/${ownerUid}`, object);
  };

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

}

const apiService = new ApiService();
export const useApiService = () => apiService;

// TODO
// CRUD partitions
// devices/Test_123/desired/configs/sysParams/partitions

// CRUD ZONES
// devices/Test_123/desired/configs/zones


