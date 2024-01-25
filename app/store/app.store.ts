import {createJSONStorage, persist} from 'zustand/middleware';
import {createAuthState, AuthState} from "./auth.store";
import {createDevicesState, DevicesState} from "./devices.store";
import {createThemeState, ThemeState} from "./theme.store";
import {create} from "zustand";
import {createSettingsState, SettingsState} from "./settings.store";
import {immer} from "zustand/middleware/immer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {ServerErrorCode, Error} from "../types/error";


interface State {
  isLoading: boolean;
  error: any;
}

type Actions = {
  setError: (error?: Error) => void;
  setIsLoading: (isLoading: boolean) => void;
}

export type AppState = State & Actions;


export interface IStore extends AppState, AuthState, DevicesState, ThemeState, SettingsState {

}


export const useStore = create<IStore>()(
  immer(persist((set, get, api) => ({
        isLoading: false,
        error: null,
        setError: (err: Error) => {
          let message = '';
          switch (err.code) {
            case ServerErrorCode.databasePermissionDenied:
              message = 'Client doesn\'t have permission to access';
              break;
            case ServerErrorCode.authNetworkRequestFailed:
            default:
          }
          set(state => {
            state.error = err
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
