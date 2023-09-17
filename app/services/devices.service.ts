import {writeFBData, readFBData} from "../utils/db";
import {DevicesRecord} from "../store/devices.store";
import {useAuthStore} from "../store";
import {UserRole} from "../types";

const {uid} = useAuthStore();

console.log('uid', uid);
const devices_id = (deviceId: string) => `devices/${deviceId}`;
const users_uid_acl = () => `/users/${uid}/acl/`;

const users_uid_acl_devices_id = (deviceId: string) => users_uid_acl().concat(devices_id(deviceId));

const loadDevices = async () => await readFBData(users_uid_acl());
const getDeviceById = async (deviceId: string) => await readFBData(users_uid_acl_devices_id(deviceId))

const registerDevice = async (deviceId: string, code: number, role: UserRole) => {
  const exist = await checkDeviceExist(deviceId);
  if (exist) {
    return;
  }
  return await writeFBData(users_uid_acl_devices_id(deviceId), {code, role});
}

const removeDevice = async (deviceId: string) => {
  await writeFBData(users_uid_acl_devices_id(deviceId), null);
  await writeFBData(devices_id(deviceId), null);
}

const checkDeviceExist = async (deviceId: string) => {
  const url = devices_id(deviceId).concat(`/tech/code`);
  return readFBData(url)
    .then((response) => {
      const unitExists = response !== null;
      console.log('user device exist: ', unitExists);
      return unitExists;
    })
    .catch((err) => {
      console.log('user device does not exist', err);
      return false;
    });
};

const flatDevicesObject = (value: DevicesRecord) => Object.entries(value).flatMap((r) => ({id: r[0], ...r[1]}));



