import {StateCreator} from "zustand";
import {UserProfile} from "../types/userProfile";
import {useApiService} from "../services/api.service";
import {useStore} from "./app.store";
import {UserSettings} from "../types/userSettings";
import {ImageData} from "../types/imageData";
import {LanguageKey} from "../i18n";

type State = {
    userProfile: UserProfile,
    userSettings: UserSettings,
    cacheImages: Record<string, string>,
    refreshCache: boolean
};

type Actions = {
    setUserProfile: (user: UserProfile) => void;
    setUserProfileImage: (image: string) => void;
    setSettings: (userSettings: UserSettings) => void;
    updateFcmTokens: () => void;
    setLanguage: (uid: string, language: string, onSuccess: any) => void;
    setRememberLogin: () => void;
    createUser: (uid: string, profile: UserProfile) => void;
    updateUser: (uid: string, profile: UserProfile, onSuccess?: any) => void;
    uploadUserImage: (uid, imageData: ImageData) => Promise<any>;
    getUserProfile: () => UserProfile,
    resetSettings: () => void;
    addToCacheImage: (uid: string, imageUri: string) => void;
    getCachedImage: (uid: string) => string;
    setRefreshCache: (value: boolean) => void;
}

export type SettingsState = State & Actions;

const InitialState: State = {
    userProfile: {
        firstName: '',
        lastName: '',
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
    },
    cacheImages: {},
    refreshCache: false,
}


const {
    updateUser,
    createUser,
    getUser,
    uploadImage,
} = useApiService();

export const createSettingsState: StateCreator<SettingsState> = (set, get, api) => ({
    ...InitialState,
    addToCacheImage: (uid: string, imageUri: string) => {
        set(state => {
            state.cacheImages[uid] = imageUri;
            return state;
        })
    },
    setRefreshCache: (value: boolean) => {
        set(state => {
            state.refreshCache = value;
            return state;
        })
    },
    getCachedImage: (uid: string) => get().cacheImages[uid],
    createUser: async (uid: string, profile: UserProfile) => {
        if (uid) {
            delete profile.password;
            await createUser(uid, profile);
            get().setUserProfile(profile);
        }
    },
    updateUser: async (uid: string, profile: UserProfile, onSuccess?: () => any) => {
        if (uid) {
            delete profile.password;
            await updateUser(uid, profile);
            get().setUserProfile({...get().userProfile, ...profile});
            get().setRefreshCache(true);
            onSuccess && onSuccess();
        }
    },
    uploadUserImage: async (uid: string, imageData: ImageData) => {
        if (imageData && uid) {
            const path = `images/users/${uid}`;
            const {metadata} = await uploadImage(path, imageData?.uri);
            let user = {...get().userProfile};
            await updateUser(uid, user);
            get().setUserProfile(user);
            return metadata;
        }
    },
    getUserProfile: () => {
        return get().userProfile;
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
        get().setRefreshCache(true);
    },
    setSettings: (userSettings: UserSettings) => {
        set(state => {
            state.userSettings = userSettings;
            return state;
        })
    },
    setUserProfileImage: (image: string) => {
        set(state => {
            state.userProfile.image = image;
            return state;
        })
    },
    updateFcmTokens: async () => {
        const {setIsLoading, setError, uid, logout, fcmTokens} = useStore.getState();
        try {
            setIsLoading(true);
            const userProfile: UserProfile = await getUser(uid);
            if (userProfile) {
                const profile = {...userProfile, fcmTokens};
                await updateUser(uid, profile);
                get().setUserProfile(profile);
            }
        } catch (e) {
            setError(e);
            logout();
        } finally {
            setIsLoading(false);
        }
    },
    setLanguage: async (uid: string, language: string, onSuccess: () => any) => {
        set((state) => {
            const userProfile = {...state.userProfile, language};
            state = {...state, userProfile};
            return state;
        });
        await updateUser(uid, get().userProfile);
        onSuccess && onSuccess();
    },
    resetSettings: () => set(InitialState),
});

