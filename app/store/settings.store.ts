import {StateCreator} from "zustand/esm";
import {UserProfile} from "../types/userProfile";
import {useApiService} from "../services/api.service";
import {useAppStore} from "./index";
import {currentLocale, i18n} from "../i18n";

export type UserSettings = {
  enableMasterPinCode: boolean;
  enableDeviceLock: boolean;
  enablePinVisibility: boolean;
  language: any;
}

type State = UserProfile & UserSettings;

type Actions = {
  setUserProfile: (user: UserProfile) => void;
  setSettings: (settings: UserSettings) => void;
  setFcmTokens: (token: string) => void;
  updateFcmTokens: () => void;
  setLanguage: (value) => void;
}

export type SettingsState = State & Actions;

const InitialState: State = {
  name: '',
  image: '',
  tel: '',
  fcmTokens: null,
  language: '',
  location: '',
  isEmailVerified: false,
  enableMasterPinCode: false,
  enableDeviceLock: true,
  enablePinVisibility: false,
}


const {
  getUserProfile,
  updateUserProfile
} = useApiService();

export const createSettingsState: StateCreator<SettingsState> = (set, get, api) => ({
  ...InitialState,
  setSettings: (settings: UserSettings) => {
    set(state => {
      state = {...state, ...settings};
      return state;
    })
  },
  setFcmTokens: (newToken: string) => {
    let fcmTokens = {['token1']: newToken};
    set(state => ({...state, fcmTokens}));
  },
  updateFcmTokens: async () => {
    const {setIsLoading, setError, uid} = useAppStore.getState();
    if (uid) {
      try {
        setIsLoading(true);
        const fcmTokens = get().fcmTokens;
        const userProfile: UserProfile = await getUserProfile(uid);
        if (userProfile?.fcmTokens !== fcmTokens) {
          const profile = {...userProfile, fcmTokens};
          await updateUserProfile(uid, profile);
          get().setUserProfile(profile);
        }
      } catch (e) {
        setError(e);
      } finally {
        setIsLoading(false);
      }
    }
  },
  setUserProfile: (user: UserProfile) => {
    set(state => {
      state = {...state, ...user};
      return state;
    })
  },
  setLanguage: async (language) => {
    set(state => {
      state = {...state, language};
      return state;
    });
  }
});

