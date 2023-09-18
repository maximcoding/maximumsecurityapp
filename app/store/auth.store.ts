import {immer} from "zustand/middleware/immer";
import {createJSONStorage, persist} from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {create} from "zustand";
import auth from "@react-native-firebase/auth";
import {createContext, FC} from 'react'

const firebaseAuth = auth();

export interface Credentials {
  email: string,
  password: string
}

type State = {
  isLoading: boolean;
  isAuthenticated?: boolean;
  displayName?: string | null;
  email?: string | null;
  emailVerified: boolean;
  phoneNumber?: string | null;
  photoUrl?: string | null;
  uid?: string;
  accessToken?: string;
  refreshToken?: string;
  expirationTime?: number | null;
  authError?: any;
  emailError?: any;
  passwordError?: any;
}

interface AuthFunction {
  (email: string, password: string): void
}

type Actions = {
  login: AuthFunction;
  register: AuthFunction;
  logout: () => any;
  clearStore: () => any;
  setAuthUser: (user: any) => void;
  setAuthError: (authError: any) => void;
  setEmailError: (emailError: string) => void;
  setPasswordError: (passwordError: string) => void;
}

export type AuthStore = State & Actions;

const InitialState: State = {
  isLoading: false,
  isAuthenticated: false,
  displayName: '',
  email: '',
  emailVerified: false,
  phoneNumber: '',
  photoUrl: '',
  uid: '',
  accessToken: '',
  refreshToken: '',
  expirationTime: null,
  authError: '',
  emailError: '',
  passwordError: ''
};
const AuthState = immer<AuthStore>((set, get, api) => ({
  ...InitialState,
  login: async (email: string, password: string) => {
    try {
      set({isLoading: true});
      const response = await firebaseAuth.signInWithEmailAndPassword(email, password);
      get().setAuthUser(response.user);
    } catch (error) {
      console.log('error',error);
      get().setAuthError(error);
    }
    set({isLoading: false});
  },
  register: async (email: string, password: string) => {
    set({isLoading: true});
    try {
      const response = await firebaseAuth.createUserWithEmailAndPassword(email, password);
      console.log(response.user);
      get().setAuthUser(response.user);
    } catch (error: any) {
      get().setAuthError(error);
    }
    set({isLoading: false});
  },
  logout: async () => {
    try {
      set({isLoading: true});
      await auth().signOut();
      set({isLoading: false});
      get().clearStore();
    } catch (error) {
      get().setAuthError(error);
    }
  },
  setAuthUser: (user: any) => {
    set({
      displayName: user.displayName,
      email: user.email,
      emailVerified: user.emailVerified,
      phoneNumber: user.phoneNumber,
      photoUrl: user.photoURL,
      uid: user.uid,
      isAuthenticated: true
    });
  },
  setAuthError: (error: any) => {
    switch (error?.code) {
      case 'auth/invalid-email':
        set({emailError: 'address is invalid.'});
        break;
      case 'auth/email-already-in-use':
        set({emailError: 'address is already in use.'});
        break;
      case 'auth/wrong-password':
        set({passwordError: 'is incorrect.'});
        break;
      case 'auth/internal-error':
        set({passwordError: 'empty password.'});
        break;
      case 'auth/user-not-found':
        set({emailError: 'not found.'});
        break;
      default:
        console.log('register error', error);
        console.log(error.stack);
    }
  },
  setEmailError: (emailError: string) => set({emailError}),
  setPasswordError: (passwordError: string) => set({passwordError}),
  clearStore: async () => {
    await AsyncStorage.clear();
    set(InitialState);
  }
}));


const UNIQUE_AUTH_KEY = 'auth-storage'

export const persisted = persist(AuthState, {
  name: UNIQUE_AUTH_KEY,
  storage: createJSONStorage(() => AsyncStorage),
  onRehydrateStorage: () => (state) => {
    console.log('AuthState', state);
  }
})

export const useAuthStore = create<AuthStore>()(persisted)

type AuthStateType = ReturnType<typeof AuthState>

export const AuthContext = createContext<AuthStateType | null>(null)
