import {createJSONStorage, persist} from 'zustand/middleware';
import {createAuthState, AuthState} from "./auth.store";
import {createDevicesState, DevicesState} from "./devices.store";
import {createThemeState, ThemeState} from "./theme.store";
import {create} from "zustand";
import {createSettingsState, SettingsState} from "./settings.store";
import {immer} from "zustand/middleware/immer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {FirebaseErrorCode, Error, ErrorMessage} from "../types/error";
import {useApiService} from "../services/api.service";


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


const {getUser} = useApiService();
export const useStore = create<IStore>()(
    immer(persist((set, get, api) => ({
            isLoading: false,
            error: null,
            setError: (err: Error) => {
                switch (err?.code || err) {
                    case FirebaseErrorCode.DatabasePermissionDenied:
                        err.message = ErrorMessage.DeviceError;
                        break;
                    case FirebaseErrorCode.AuthNetworkRequestFailed:
                        err.message = FirebaseErrorCode.AuthNetworkRequestFailed;
                        break;
                    default:
                }
                set(state => {
                    state.error = err || null;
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
                state.error = null;
                return state;
            }
        }
    ))
);

export function useZustandStore() {
    return useStore();
}
