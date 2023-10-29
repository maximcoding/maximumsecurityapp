import auth from "@react-native-firebase/auth";
import {StateCreator} from 'zustand';
import {useApiService} from "../services/api.service";
import {useAppStore} from "./index";
import {UserProfile} from "../types/userProfile";
import {navigate} from "../navigators";
import {NAVIGATIONS} from "../screens";
import {fi} from "date-fns/locale";


export interface Credentials {
  email: string,
  password: string
}

type State = {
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
  (email: string, phone: string, password: string): void
}

type Actions = {
  login: ILogin;
  register: IRegister;
  logout: () => any;
  clearStore: () => any;
  setAuthUser: (user: any) => void;
  setAuthError: (authError: any) => void;
  setPhoneError: (phoneError: any) => void;
  setEmailError: (emailError: string) => void;
  setPasswordError: (passwordError: string) => void;
}

export type AuthState = State & Actions;

const InitialState: State = {
  isAuthenticated: false,
  accessToken: '',
  refreshToken: '',
  authError: '',
  emailError: '',
  passwordError: '',
  phoneError: ''
};


const {signInWithEmailAndPassword, createUserWithEmailAndPassword, createUserProfile} = useApiService();


export const createAuthState: StateCreator<AuthState> = (set, get, api) => ({
  ...InitialState,
  login: async (email: string, password: string) => {
    const {setIsLoading} = useAppStore.getState();
    try {
      setIsLoading(true);
      const response = await signInWithEmailAndPassword(email, password);
      get().setAuthUser(response.user);
    } catch (authError) {
      get().setAuthError(authError);
    } finally {
      setIsLoading(false);
    }
  },
  register: async (email: string, tel: string, password: string) => {
    const {setIsLoading, setUserProfile} = useAppStore.getState();
    try {
      setIsLoading(true);
      const response = await createUserWithEmailAndPassword(email, password);
      const userProfile: UserProfile = {tel: tel, name: '', image: '', location: ''}
      await createUserProfile(response.user.uid, userProfile);
      setUserProfile(userProfile);
      get().setAuthUser(response.user);
    } catch (authError: any) {
      get().setAuthError(authError);
    } finally {
      setIsLoading(false);
    }
  },
  logout: async () => {
    const {setIsLoading} = useAppStore.getState();
    try {
      setIsLoading(true);
      await auth().signOut();
      set({isAuthenticated: false});
    } catch (authError) {
      get().setAuthError(authError);
    } finally {
      setIsLoading(false);
    }
  },
  setAuthUser: (user: any) => {
    set({
      uid: user.uid,
      isAuthenticated: true
    });
  },
  setAuthError: (error: any) => {
    const {setError} = useAppStore.getState();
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
        set({passwordError: 'is incorrect.'});
        setError(error);
        break;
      case 'auth/internal-error':
        set({passwordError: 'empty password.'});
        setError(error);
        break;
      case 'auth/user-not-found':
        set({emailError: 'not found.'});
        setError(error);
        break;
      default:
        setError(error);
    }
  },
  setPhoneError: (phoneError: string) => set({phoneError}),
  setEmailError: (emailError: string) => set({emailError}),
  setPasswordError: (passwordError: string) => set({passwordError}),
  clearStore: async () => {
    set({...InitialState});
  },
});

