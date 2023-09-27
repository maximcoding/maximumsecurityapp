import {StateCreator} from "zustand";
import {ErrorType, useAppStore} from "./index";
import {useApiService} from "../services/api.service";
import {UserRole} from "../types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {de} from "date-fns/locale";

export interface IUserDevice {
  code: number;
  expirationTime: number;
  role?: UserRole | null;
  attempts?: number;
  isLocked?: boolean;
}


export type DevicesRecord = Record<string, IUserDevice>;

type State = {
  error: any;
  devices?: DevicesRecord | any;
}

type Actions = {
  getDevices: () => any;
  registerUserDevice: (deviceId: string, userDevice: IUserDevice, onSuccess: () => any) => any;
  checkUserDeviceExist: (deviceId: string) => any;
  removeUserDevice: (deviceId: string) => any
  getUserDevice: (deviceId: string) => any;
  updateUserDevice: (deviceId: string, device: IUserDevice) => any;
  lockUserDevice: (deviceId: string, device: IUserDevice) => any;
  setAttempts: (deviceId: string, device: IUserDevice) => any;
  deleteAttempts: (deviceId: string, device: IUserDevice) => any;
}

// AsyncStorage.clear();

export type DeviceState = State & Actions;

const {
  getDevices,
  registerDevice,
  checkUserDeviceExist,
  updateUserDevice,
  getUserDevice,
  removeDevice
} = useApiService();

export const createDeviceState: StateCreator<DeviceState> = (set, get, api) => ({
  devices: null,
  error: '',
  getDevices: async () => {
    const {setIsLoading, setError, uid} = useAppStore.getState();
    try {
      setIsLoading(true);
      if (uid) {
        const devices = await getDevices(uid);
        set(state => {
          state.devices = devices;
          return state;
        });
        return devices;
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  registerUserDevice: async (newDeviceId: string, userDevice: IUserDevice, onSuccess: () => any) => {
    const {setIsLoading, uid, setError} = useAppStore.getState();
    let roleNotAllowed = userDevice.role !== UserRole.Technician;
    if (roleNotAllowed) {
      setError({code: ErrorType.NotAllowed})
      return;
    }
    try {
      setIsLoading(true);
      if (uid) {
        const onResponse = (data: IUserDevice, error?: any) => set(state => {
          if (error) {
            setError(error);
            return state;
          }
          let devices = state.devices;
          if (!devices) {
            devices = {};
          }
          devices[newDeviceId] = data;
          state.devices = devices;
          return state;
        });
        await registerDevice(uid, newDeviceId, userDevice, onResponse);
        onSuccess();
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  checkUserDeviceExist: async (newDeviceId: string) => {
    const {setIsLoading, uid, setError} = useAppStore.getState();
    try {
      setIsLoading(true);
      if (uid) {
        return await checkUserDeviceExist(uid, newDeviceId)
      }
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false)
    }
  },
  setAttempts: (deviceId: string, userDevice: IUserDevice) => {
    set(state => {
      state.devices[deviceId] = userDevice;
      return state;
    })
  },
  deleteAttempts: (deviceId: string, userDevice: IUserDevice) => {
    delete userDevice?.attempts;
    set(state => {
      state.devices[deviceId] = userDevice;
      return state;
    })
  },
  updateUserDevice: async (deviceId: string, userDevice: IUserDevice) => {
    const {setIsLoading, uid, setError} = useAppStore.getState();
    try {
      setIsLoading(true);
      if (deviceId && uid) {
        const onResponse = (data: IUserDevice, error: any) => set(state => {
          if (error) {
            setError(error);
            return state;
          }
          state.devices[deviceId] = data;
          console.log('updateUserDevice state', data);
          return state;
        });
        await updateUserDevice(uid, deviceId, userDevice, onResponse);
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  lockUserDevice: async (deviceId: string, userDevice: IUserDevice) => {
    await get().updateUserDevice(deviceId, userDevice);
  },
  getUserDevice: async (deviceId: string) => {
    const {setIsLoading, uid, setError} = useAppStore.getState();
    try {
      setIsLoading(true);
      if (deviceId && uid) {
        const userDevice: IUserDevice = await getUserDevice(uid, deviceId);
        set(state => {
          state.devices[deviceId] = userDevice;
          return state;
        })
        return userDevice;
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  removeUserDevice: async (deviceId: string) => {
    const {setIsLoading, uid, setError} = useAppStore.getState();
    try {
      setIsLoading(true);
      if (uid) {
        await removeDevice(uid, deviceId);
        await get().getDevices();
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
});



