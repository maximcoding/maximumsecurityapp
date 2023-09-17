import {immer} from "zustand/middleware/immer";
import {createJSONStorage, persist} from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {create} from "zustand";
import {produce} from "immer";
import {createContext} from "react";

const DEVICES_STORAGE_KEY = 'app-devices'

interface IDevice {
}

export type DevicesRecord = Record<string, IDevice>;

type State = {
  devices?: DevicesRecord | any;
}

type Actions = {
  load: () => any;
  register: (deviceId: string, code: number) => any;
  getById: (deviceId: string) => any;
  update: (item: any) => any;
  remove: (item: any) => any;
}

export type DevicesStore = State & Actions;

const DevicesState = immer<DevicesStore>((set, get, api) => ({
  devices: null,
  load: () => {
    set(produce((state) => state.lush.forest.contains = null)
    )
  },
  register: (deviceId: string, code: number) => {
  },
  getById: (deviceId: string) => {
  },
  update: (item: any) => {
  },
  remove: (item: any) => {
  }
}));
export const persistState = persist(DevicesState, {
  name: DEVICES_STORAGE_KEY,
  storage: createJSONStorage(() => AsyncStorage),
  onRehydrateStorage: () => async (state) => {
    console.log('DeviceState', state);
  }
})

export const useDevicesStore = create<State & Actions>()(persistState)

type DevicesStateType = ReturnType<typeof DevicesState>
export const DeviceContext = createContext<DevicesStateType | null>(null)



