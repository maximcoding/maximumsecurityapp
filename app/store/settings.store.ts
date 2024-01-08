import {StateCreator} from "zustand/esm";
import {UserProfile} from "../types/userProfile";
import {useApiService} from "../services/api.service";
import {useStore} from "./index";
import {UserSettings} from "../types/userSettings";
import {ImageData} from "../types/imageData";
import {LanguageKey} from "../i18n";

type State = {
  userProfile: UserProfile,
  userSettings: UserSettings,
};

type Actions = {
  setUserProfile: (user: UserProfile) => void;
  setUserProfileImage: (image: string) => void;
  setSettings: (userSettings: UserSettings) => void;
  setFcmTokens: (token: string) => void;
  updateFcmTokens: () => void;
  setLanguage: (language: string) => void;
  setRememberLogin: () => void;
  createUser: (uid: string, profile: UserProfile) => void;
  uploadUserImage: (uid, imageData: ImageData) => Promise<any>;
  resetSettings: () => void;
}

export type SettingsState = State & Actions;

const InitialState: State = {
  userProfile: {
    name: '',
    phone: '',
    email: '',
    image: '',
    location: '',
    language: LanguageKey.english,
    fcmTokens: null,
    phoneVerified: false,
    emailVerified: false,
  },
  userSettings: {
    rememberLogin: false,
    enableMasterPinCode: false,
    enableDeviceLock: false,
    enablePinVisibility: false
  }
}


const {
  updateUser,
  createUser,
  getUser,
  uploadUserImage,
} = useApiService();

export const createSettingsState: StateCreator<SettingsState> = (set, get, api) => ({
  ...InitialState,
  createUser: async (uid: string, profile: UserProfile) => {
    if (uid) {
      delete profile.password;
      await createUser(uid, profile);
      get().setUserProfile(profile);
    }
  },
  uploadUserImage: async (uid: string, imageData: ImageData) => {
    if (imageData) {
      const {metadata} = await uploadUserImage(uid, imageData);
      let user = {...get().userProfile, image: metadata?.name};
      await updateUser(uid, user);
      get().setUserProfile(user);
      return metadata;
    }
  },
  setRememberLogin: () => set(state => {
    const {rememberLogin} = state.userSettings;
    state.userSettings.rememberLogin = !rememberLogin;
    return state;
  }),
  setUserProfile: (userProfile: UserProfile) => {
    set(state => {
      state.userProfile = userProfile;
      return state;
    })
  },
  setSettings: (userSettings: UserSettings) => {
    set(state => {
      state.userSettings = userSettings;
      return state;
    })
  },
  setFcmTokens: (newToken: string) => {
    let fcmTokens = {['token1']: newToken};
    set(state => {
      state.userProfile.fcmTokens = fcmTokens;
      return state;
    });
    get().updateFcmTokens();
  },
  setUserProfileImage: (image: string) => {
    set(state => {
      state.userProfile.image = image;
      return state;
    })
  },
  updateFcmTokens: async () => {
    const {setIsLoading, setError, uid, logout} = useStore.getState();
    try {
      setIsLoading(true);
      const fcmTokens = get().userProfile.fcmTokens;
      const userProfile: UserProfile = await getUser(uid);
      if (userProfile) {
        const profile = {...userProfile, fcmTokens};
        await updateUser(uid, profile);
        get().setUserProfile(profile);
      }
    } catch (e) {
      console.log('ERRRROR', e);
      setError(e);
      logout();
    } finally {
      setIsLoading(false);
    }
  },
  setLanguage: (language: string) => {
    set(state => {
      const userProfile = {...state.userProfile, language};
      state = {...state, userProfile};
      return state;
    });
  },
  resetSettings: () => set(InitialState),
});

