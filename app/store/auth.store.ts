import auth from "@react-native-firebase/auth";
import {StateCreator} from 'zustand';
import {useApiService} from "../services/api.service";
import {useStore} from "./index";
import {UserProfile} from "../types/userProfile";
import {ImageData} from "../types/imageData";

export interface Credentials {
  email: string,
  password: string
}

type State = {
  fcmTokens: any;
  isAuthenticated?: boolean;
  uid?: string;
  accessToken?: string;
  refreshToken?: string;
  expirationTime?: number | null;
  authError?: any;
  emailError?: any;
  passwordError?: any;
  phoneError?: any;
}

interface ILogin {
  (email: string, password: string): void
}

interface IRegister {
  (email: string, phone: string, password: string, photo: any, firstName: string, onSuccess: any): void
}

type Actions = {
  setFcmTokens: (token: string) => void;
  login: ILogin;
  register: IRegister;
  logout: () => any;
  setUserUid: (uid: string) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setAuthError: (authError: any) => void;
  setPhoneError: (phoneError: any) => void;
  setEmailError: (emailError: string) => void;
  setPasswordError: (passwordError: string) => void;
  reset: () => void;
}

export type AuthState = State & Actions;

const InitialState: State = {
  fcmTokens: [],
  isAuthenticated: false,
  accessToken: '',
  refreshToken: '',
  authError: '',
  emailError: '',
  passwordError: '',
  phoneError: '',
};


const {
  updateUser,
  getUser,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} = useApiService();


export const createAuthState: StateCreator<AuthState> = (set, get, api) => ({
  ...InitialState,
  setFcmTokens: (newToken: string) => {
    let fcmTokens = {['token1']: newToken};
    set(state => {
      state.fcmTokens = fcmTokens;
      return state;
    });
  },
  login: async (email: string, password: string) => {
    const {userProfile, setUserProfile} = useStore.getState();
    try {
      const {user} = await signInWithEmailAndPassword(email, password);
      const savedUser = await getUser(user.uid);
      savedUser.language = userProfile.language;
      savedUser.lastSignInTime = user['lastSignInTime'] || new Date().valueOf();
      await updateUser(user.uid, savedUser);
      setUserProfile(savedUser);
      get().setUserUid(user.uid);
      get().setIsAuthenticated(true);
      return user.uid;
    } catch (authError) {
      get().setAuthError(authError);
    }
  },
  register: async (email: string,
                   phone: string,
                   password: string,
                   imageData: ImageData,
                   firstName: string,
                   onSuccess: () => any) => {
    const {createUser, uploadUserImage, userProfile} = useStore.getState();
    try {
      const {user} = await createUserWithEmailAndPassword(email, password);
      if (user.uid) {
        await createUser(user.uid, {
          ...userProfile, email,
          lastSignInTime: user['lastSignInTime'] || new Date().valueOf(),
          emailVerified: user.emailVerified,
          name: firstName, phone
        } as UserProfile);
        get().setUserUid(user.uid);
      }
      if (imageData) {
        await uploadUserImage(user.uid, imageData);
      }
      onSuccess();
    } catch (authError: any) {
      get().setAuthError(authError);
    }
  },
  logout: async () => {
    const {setIsLoading} = useStore.getState();
    try {
      setIsLoading(true);
      auth().signOut();
      get().setIsAuthenticated(false);
    } catch (authError) {
      get().setAuthError(authError);
    } finally {
      setIsLoading(false);
    }
  },
  setUserUid: (uid: string) => set({uid}),
  setIsAuthenticated: (isAuthenticated: boolean) => set({isAuthenticated}),
  setAuthError: (error: any) => {
    const {setError} = useStore.getState();
    switch (error?.code) {
      case 'database/permission-denied':
        set({emailError: 'user does not exist.'});
        setError(error);
        break;
      case 'auth/invalid-email':
        set({emailError: 'email is invalid.'});
        setError(error);
        break;
      case 'auth/email-already-in-use':
        set({emailError: 'email is already in use.'});
        setError(error);
        break;
      case 'auth/wrong-password':
        set({passwordError: 'wrong password.'});
        setError(error);
        break;
      case 'auth/internal-error':
        set({passwordError: 'auth server error.'});
        setError(error);
        break;
      case 'auth/user-not-found':
        set({emailError: 'user not found.'});
        setError(error);
        break;
      default:
        setError(error);
    }
  },
  setPhoneError: (phoneError: string) => set({phoneError}),
  setEmailError: (emailError: string) => set({emailError}),
  setPasswordError: (passwordError: string) => set({passwordError}),
  reset: () => {
    const state = useStore.getState();
    state.resetDevices();
    state.resetTheme();
    state.resetSettings();
    // AsyncStorage.clear();
    return set(InitialState);
  },
});

