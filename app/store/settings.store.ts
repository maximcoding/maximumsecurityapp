import {StateCreator} from "zustand/esm";


export interface IUserAccount {
  email?: string | null;
  name: string;
  phone?: string;
  photoUrl?: string | null;
  isEmailVerified: boolean;
}

export interface ISettings {
  enableMasterPinCode: boolean;
  enableDeviceLock: boolean;
  enablePinVisibility: boolean;
  language: any;
}

type State = IUserAccount & ISettings;

type Actions = {
  setUser: (user: IUserAccount) => void;
  setSettings: (settings: ISettings) => void;
}

export type SettingsState = State & Actions;

const InitialState: State = {
  email: '',
  isEmailVerified: false,
  name: '',
  phone: '',
  photoUrl: '',
  enableMasterPinCode: false,
  enableDeviceLock: true,
  enablePinVisibility: false,
  language: '',
}

export const createSettingsState: StateCreator<SettingsState> = (set, get, api) => ({
  ...InitialState,
  setSettings: (settings: ISettings) => {
    set(state => {
      state = {...state, ...settings};
      return state;
    })
  },
  setUser: (user: IUserAccount) => {
    set(state => {
      state = {...state, ...user};
      return state;
    })
  }
});

