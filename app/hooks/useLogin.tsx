import {useState, useEffect, useCallback} from "react";
import {useStore} from "../store/app.store.ts";
import {useIsFirstTimeOpen} from "./useIsFirstTimeOpen.tsx";
import {UserProfile} from "../types/userProfile.tsx";
import {navigate} from "../navigators";
import {NAVIGATIONS, SCREENS} from "../screens";
import {Alert} from "react-native";
import {AccessToken, LoginManager} from "react-native-fbsdk-next";
import {auth} from "../../firebase.config";

export const useLogin = () => {
    const {
        login,
        setEmailError,
        setPasswordError,
        setPhoneError,
        setUserProfile,
        reset,
        setIsAuthenticated,
        userProfile,
        userSettings,
        setIsLoading
    } = useStore();
    const {rememberLogin} = userSettings;
    const [email, setEmail] = useState(rememberLogin ? userProfile.email : '');
    const [password, setPassword] = useState(rememberLogin ? userProfile.password : '');
    const {isFirstTimeOpen} = useIsFirstTimeOpen();

    // Reset errors and set initial data on mount
    useEffect(() => {
        setEmailError('');
        setPasswordError('');
        setPhoneError('');
        setEmail(userProfile.email);
        setPassword(userProfile.password);
    }, []);

    const onSuccess = useCallback(async (userProfile: UserProfile, authUser) => {
        if (userProfile.email && !authUser?.emailVerified) {
            navigate(SCREENS.VerificationEmail, {email: userProfile.email});
            return;
        }

        if (isFirstTimeOpen) {
            navigate(NAVIGATIONS.OnBoarding);
        } else {
            setIsAuthenticated(true);
        }
    }, [isFirstTimeOpen, setIsAuthenticated]);

    const onLogin = useCallback(async () => {
        let updatedProfile = {...userProfile, email};
        setUserProfile(updatedProfile);
        if (email && password) {
            try {
                setIsLoading(true);
                await login(email, password, onSuccess);
            } catch (e) {
                Alert.alert("Error", JSON.stringify(e));
            } finally {
                setIsLoading(false);
            }
        }
    }, [email, password, userProfile, login, setUserProfile, onSuccess]);

    const handleFacebookLogin = useCallback(async () => {
        const result = await LoginManager.logInWithPermissions(['public_profile', 'email', 'phone']);
        if (result.isCancelled) {
            throw 'User cancelled the login process';
        }

        const data = await AccessToken.getCurrentAccessToken();
        if (!data) {
            throw 'Something went wrong obtaining access token';
        }

        const facebookCredential = auth.FacebookAuthProvider.credential(data.accessToken);
        const res = await auth().signInWithCredential(facebookCredential);
        return res;
    }, []);

    const handleGoogleLogin = useCallback(async () => {

    }, []);

    return {
        email,
        password,
        setEmail,
        setPassword,
        onLogin,
        handleFacebookLogin,
        handleGoogleLogin
    };
};
