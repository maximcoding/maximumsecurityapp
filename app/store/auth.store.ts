import {StateCreator} from 'zustand';
import {useApiService} from "../services/api.service";
import {useStore} from "./app.store";
import {UserProfile} from "../types/userProfile";
import {ImageData} from "../types/imageData";
import {FirebaseErrorCode} from "../types/error";
import {useAuthService} from "../services/auth.service";
import {Alert} from "react-native";
import {UserRole} from "../types";
import auth from "@react-native-firebase/auth";

export interface Credentials {
    email: string,
    password: string
}

type State = {
    authUser: any;
    fcmTokens: any;
    isAuthenticated?: boolean;
    uid?: string;
    email: string;
    password: string;
    role?: UserRole;
    accessToken?: string;
    refreshToken?: string;
    expirationTime?: number | null;
    authError?: any;
    emailError?: any;
    passwordError?: any;
    phoneError?: any;
}

interface ILogin {
    (email: string, password: string,
     onSuccess: (userProfile: UserProfile, authUser) => any): void
}

interface IRegister {
    (email: string, phone: string, password: string, photo: any, firstName: string, lastName: string, onSuccess: any): void
}

type Actions = {
    setAuthUser: (authUser: any) => void;
    setFcmTokens: (token: string) => void;
    login: ILogin;
    registerUser: IRegister;
    logout: () => any;
    setUserUid: (uid: string) => void;
    setIsAuthenticated: (isAuthenticated: boolean) => void;
    setAuthError: (authError: any) => void;
    setPhoneError: (phoneError: any) => void;
    setEmailError: (emailError: string) => void;
    setPasswordError: (passwordError: string) => void;
    reset: () => void;
    checkAuthState: () => void;
}

export type AuthState = State & Actions;

const InitialState: State = {
    authUser: null,
    email: null,
    password: null,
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
    isFirebaseUserExist,
} = useApiService();

const {
    sendEmailVerification,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut
} = useAuthService();

const {removeFCMFromUser} = useApiService();

export const createAuthState: StateCreator<AuthState> = (set, get, api) => ({
    ...InitialState,
    setFcmTokens: (newToken: string) => {
        let fcmTokens = {['token1']: newToken};
        set(state => {
            state.fcmTokens = fcmTokens;
            return state;
        });
    },
    setAuthUser: authUser => {
        set({authUser})
    },
    login: async (email: string, password: string, onSuccess) => {
        const {userProfile, setUserProfile, setAuthUser, setAuthError} = useStore.getState();
        try {
            const {user} = await signInWithEmailAndPassword(email, password);
            if (user) {
                setAuthUser(user);
                set({email});
                set({password});
                const savedUser = await getUser(user.uid);
                savedUser.language = userProfile.language;
                savedUser.lastSignInTime = user['lastSignInTime'] || new Date().toISOString().valueOf();
                await updateUser(user.uid, savedUser);
                setUserProfile(savedUser);
                get().setUserUid(user.uid);
                onSuccess(savedUser, user);
                return user.uid;
            }
        } catch (authError) {
            setAuthError(authError);
        }
    },
    registerUser: async (email: string,
                         phone: string,
                         password: string,
                         imageData: ImageData,
                         firstName: string,
                         lastName: string,
                         onSuccess?: (email: string, phone: string) => any) => {
        const {createUser, uploadUserImage, userProfile, setAuthUser} = useStore.getState();
        try {
            const credential = await createUserWithEmailAndPassword(email, password);
            await sendEmailVerification(email);
            const uid = credential.user?.uid;
            if (uid) {
                createUser(uid, {
                    ...userProfile,
                    email: email,
                    phone: phone,
                    emailVerified: credential?.user?.emailVerified,
                    firstName: firstName,
                    lastName: lastName,
                } as UserProfile);
                get().setUserUid(uid);
            }
            setAuthUser(credential?.user);
            if (imageData) {
                await uploadUserImage(uid, imageData);
            }
            set({email});
            set({password});
            return email;
        } catch (err: any) {
            get().setAuthError(err);
            throw err;
        }
    },
    logout: async () => {
        const {setIsLoading} = useStore.getState();
        try {
            setIsLoading(true);
            // removeFCMFromUser(get().uid);
            await signOut();
            get().setIsAuthenticated(false);
        } catch (authError) {
            Alert.alert('logout error', authError.message);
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
            case FirebaseErrorCode.AuthInvalidEmail:
            case FirebaseErrorCode.AuthUserNotFound:
                get().setEmailError(FirebaseErrorCode.AuthInvalidEmail);
                break;
            case FirebaseErrorCode.AuthEmailAlreadyInUse:
                get().setEmailError(FirebaseErrorCode.AuthEmailAlreadyInUse);
                break;
            case FirebaseErrorCode.AuthWrongPassword:
                get().setPasswordError(FirebaseErrorCode.AuthWrongPassword);
                break;
            case FirebaseErrorCode.DatabasePermissionDenied:
            case FirebaseErrorCode.AuthNetworkRequestFailed:
            case FirebaseErrorCode.AuthInternalError:
            case FirebaseErrorCode.StoreObjectNotFound:
            case FirebaseErrorCode.MessagingError:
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
        return set(InitialState);
    },
    // Set user on app launch
    checkAuthState: async () => {
        const {setUserProfile, setAuthError} = useStore.getState();
        const logout = () => {
            get().setUserUid(null);
            set({
                uid: null,
                email: null,
                password: null,
                authUser: null,
                isAuthenticated: false,
            });
        }
        try {
            const result = await isFirebaseUserExist();
            const userExists = result.data['userExists'];
            const disabled = result.data['disabled'];
            const user = auth().currentUser;
            if (user && userExists && !disabled) {
                try {
                    const savedUser = await getUser(user.uid);
                    savedUser.lastSignInTime = user['lastSignInTime'] || new Date().toISOString().valueOf();
                    await updateUser(user.uid, {
                        ...savedUser,
                        lastSignInTime: user['lastSignInTime'] || new Date().toISOString().valueOf()
                    });
                    setUserProfile(savedUser);
                    set({uid: user.uid, email: user.email, authUser: user});
                } catch (authError) {
                    setAuthError(authError);
                }
                return;
            } else {
                logout();
            }
        } catch (e) {
            logout();
        }
    }
});

