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
  (email: string, phone: string, password: string, photo: any): void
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
  phoneError: '',
};


const {
  updateUser,
  getUser,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} = useApiService();


export const createAuthState: StateCreator<AuthState> = (set, get, api) => ({
  ...InitialState,
  login: async (email: string, password: string) => {
    const {userProfile, setUserProfile} = useStore.getState();
    try {
      const {user} = await signInWithEmailAndPassword(email, password);
      get().setAuthUser(user);
      const savedUser = await getUser(user.uid);
      savedUser.language = userProfile.language;
      savedUser.lastLogin = new Date().valueOf();
      await updateUser(user.uid, savedUser);
      setUserProfile(savedUser);
    } catch (authError) {
      get().setAuthError(authError);
    } finally {
    }
  },
  register: async (email: string, phone: string, password: string, imageData: ImageData) => {
    const {createUser, uploadUserImage, userProfile} = useStore.getState();
    try {
      const {user} = await createUserWithEmailAndPassword(email, password);
      get().setAuthUser(user);
      let profile: UserProfile = {...userProfile, email, phone};
      await createUser(user.uid, profile);
      await uploadUserImage(user.uid, imageData);
    } catch (authError: any) {
      get().setAuthError(authError);
    } finally {
    }
  },
  logout: async () => {
    const {setIsLoading} = useStore.getState();
    try {
      setIsLoading(true);
      auth().signOut();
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
  clearStore: async () => {
    // set({setPhoneError: null})
    // set({passwordError: null})
    // set({setAuthError: null})
    // set({emailError: null})
    set({...InitialState});
  },
});

