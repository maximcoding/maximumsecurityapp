import {createJSONStorage, persist} from 'zustand/middleware';
import {createAuthState, AuthState} from "./auth.store";
import {createDevicesState, DevicesState} from "./devices.store";
import {createThemeState, ThemeState} from "./theme.store";
import {create} from "zustand";
import {createSettingsState, SettingsState} from "./settings.store";
import {immer} from "zustand/middleware/immer";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface State {
  isLoading: boolean;
  error: any;
}

export enum ErrorType {
  NotAllowed = 'NotAllowed',
  PermissionDenied = 'database/permission-denied',
  IsEmptyValidation = 'validation.cannotBeEmpty',
  NetworkRequestFailed = 'auth/network-request-failed',
  AlreadyExistValidation = 'validation.alreadyExist',
  DeviceLocked = 'client/deviceLocked',
  InvalidSerialNumber = 'client/invalidSerialNumber',
  DeviceAlreadyExist = 'client/deviceAlreadyExist',
  UnrecognizedDeviceType = 'client/unrecognizedDeviceType',
  RetryZoneLearn = 'client/retryZoneLearn'
}

type Actions = {
  setError: (error: any, errorType?: ErrorType) => void;
  setIsLoading: (isLoading: boolean) => void;
}

export type AppState = State & Actions;


export interface IStore extends AppState, AuthState, DevicesState, ThemeState, SettingsState {

}

export const useStore = create<IStore>()(
  immer(
    persist((set, get, api) => ({
        isLoading: false,
        setError: (err: { code: ErrorType, message: string }) => {
          let error = err;
          switch (err.code) {
            case ErrorType.PermissionDenied:
              let message = 'Client doesn\'t have permission to access';
              break;
            case ErrorType.AlreadyExistValidation:
            case ErrorType.IsEmptyValidation:
            case ErrorType.DeviceLocked:
            case ErrorType.NetworkRequestFailed:
            default:
          }
          set(state => {
            state.error = error;
            return state;
          });
        },
        setIsLoading: (isLoading: boolean) => set({isLoading}),
        ...createAuthState(set, get, api),
        ...createDevicesState(set, get, api),
        ...createThemeState(set, get, api),
        ...createSettingsState(set, get, api)
      }), {
        name: 'app-storage',
        version: 1, // a migration will be triggered if the version in the storage mismatches this one
        storage: createJSONStorage(() => AsyncStorage),
        skipHydration: false,
        onRehydrateStorage: () => (state) => {
          return state;
        }
      }
    ))
);

export function useZustandStore() {
  return useStore();
}
