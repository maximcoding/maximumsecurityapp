import {createJSONStorage, persist} from 'zustand/middleware';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {createAuthState, AuthState} from "./auth.store";
import {createDeviceState, DevicesRecord, DeviceState} from "./devices.store";
import {createThemeState, ThemeState} from "./theme.store";
import {create} from "zustand";
import {createSettingsState, SettingsState} from "./settings.store";
import {immer} from "zustand/middleware/immer";
import {listenDevices} from "../services/api.service";
import {i18n} from "../i18n";

interface State {
  isLoading: boolean;
  error: any;
}

export enum ErrorType {
  NotAllowed = 'NotAllowed',
  PermissionDenied = 'database/permission-denied',
  IsEmptyValidation = 'validation.cannotBeEmpty',
  AlreadyExistValidation = 'validation.alreadyExist',
  DeviceLocked = 'client/deviceLocked'
}

type Actions = {
  setError: (error: any, errorType?: ErrorType) => void;
  setIsLoading: (isLoading: boolean) => void;
}

export type AppState = State & Actions;


export interface IStore extends AppState, AuthState, DeviceState, ThemeState, SettingsState {
}

export const useAppStore = create<IStore>()(
  immer(
    persist((set, get, api) => ({
        isLoading: false,
        setError: (err: any) => {
          let error = err.error || err;
          switch (err.code) {
            case ErrorType.PermissionDenied:
              error = 'Client doesn\'t have permission to access';
              break;
            case ErrorType.AlreadyExistValidation:
            case ErrorType.IsEmptyValidation:
            case ErrorType.DeviceLocked:
            default:
              error = err.code;
              error = err.code;
          }
          set({error: error || ''});
        },
        setIsLoading: (isLoading: boolean) => set({isLoading}),
        ...createAuthState(set, get, api),
        ...createDeviceState(set, get, api),
        ...createThemeState(set, get, api),
        ...createSettingsState(set, get, api)
      }), {
        name: 'app-storage',
        storage: createJSONStorage(() => AsyncStorage),
        onRehydrateStorage: () => (state) => {
          if (state?.language) {
            i18n.changeLanguage(state?.language);
          }
          if (state?.devices) {
            listenDevices(Object.keys(state?.devices), (data, deviceId) => {
              console.log(`device ${deviceId} alert: `, data);
            });
          }
          // console.log('app-storage:', state);
        }
      }
    ))
);
