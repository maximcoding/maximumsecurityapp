import {auth} from "../../firebase.config";
import {Alert} from "react-native";
import firebase from "firebase/compat";
import ConfirmationResult = firebase.auth.ConfirmationResult;
import UserCredential = firebase.auth.UserCredential;


interface IAuthService {
    sendPasswordResetEmail: (email: string) => Promise<any>;
    verifyPasswordResetCode: (code: string) => Promise<any>;
    confirmPasswordReset: (code: string, newPassword: string) => Promise<any>;
    signInWithEmailAndPassword: (email: string, password: string) => Promise<any>;
    createUserWithEmailAndPassword: (email: string, password: string) => Promise<any>;
}


class AuthService implements IAuthService {

    //  Create user with Email and Password
    createUserWithEmailAndPassword = async (email: string, password: string) => {
        try {
            return await auth().createUserWithEmailAndPassword(email, password);
        } catch (err) {
            throw err;
        } finally {
        }
    }

    // Sign In With Email and Password
    signInWithEmailAndPassword = async (email: string, password: string) => {
        try {
            return await auth().signInWithEmailAndPassword(email, password);
        } catch (err) {
            throw err;
        } finally {
        }
    }

    // Sign In With Phone Number
    signInWithPhoneNumber = async (phone: string) => {
        try {
            return await auth().signInWithPhoneNumber(phone);
        } catch (err) {
            throw err;
        } finally {
        }
    }

    // Sign In With credentials from confirmation code
    signInWithCredential = async (confirmation: ConfirmationResult, code6Digit: string) => {
        try {
            // Sign in using the credential
            const credential = auth.PhoneAuthProvider.credential(confirmation.verificationId, code6Digit);
            await auth().signInWithCredential(credential);
        } catch (error) {
            Alert.alert("Sign in with credential is failed", error.message);
            throw error;
        }
    }

    // Send Email Verification to user;
    sendEmailVerification = async (authUser: any) => {
        // const config = {
        //     handleCodeInApp: true,
        //     android: {
        //         installApp: true,
        //         packageName: 'com.maximumsecurityapp',
        //     },
        //     url: 'https://rfn-test.firebaseapp.com',
        // };
        // auth().settings.forceRecaptchaFlowForTesting = true;
        return await auth().currentUser.sendEmailVerification()
    }

    // Checks if user email is verified
    checkEmailVerification = () => {
        const user = auth().currentUser;
        if (user) {
            user.reload(); // Ensure the latest user state is fetched
            return user.emailVerified;
        }
    }

    verifyPhoneNumberWithMultiFactorInfo = async (hint, session) => {
        try {
            return await auth().verifyPhoneNumberWithMultiFactorInfo(hint, session);
        } catch (err) {
            throw err;
        } finally {
        }
    }
    verifyPhoneNumberForMultiFactor = async (info) => {
        try {
            return await auth().verifyPhoneNumberForMultiFactor(info);
        } catch (err) {
            throw err;
        } finally {
        }
    }
    sendPasswordResetEmail = async (email: string) => {
        try {
            return await auth().sendPasswordResetEmail(email);
        } catch (err) {
            throw err;
        } finally {
        }
    }
    verifyPasswordResetCode = async (code: string) => {
        try {
            return await auth().verifyPasswordResetCode(code);
        } catch (err) {
            throw err;
        } finally {
        }
    }
    confirmPasswordReset = async (code: string, newPassword: string) => {
        try {
            return await auth().confirmPasswordReset(code, newPassword);
        } catch (err) {
            throw err;
        } finally {
        }
    }


    sendVerificationCode = async (phone: string) => {
        try {
            // At this point, the code has been sent to the user's phone.
            return await auth().verifyPhoneNumber(phone);
        } catch (error) {
            throw error;
        }
    }

    signOut = () => {
        auth().signOut();
    }

}


const authService = new AuthService();
export const useAuthService = () => authService;


