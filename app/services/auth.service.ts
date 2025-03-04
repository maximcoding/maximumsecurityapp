import {messaging, auth} from "../../firebase.config";
import {Alert} from "react-native";
import {FirebaseErrorCode} from "../types/error.ts";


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
            Alert.alert(err.code, err.message);
            throw err;
        } finally {
        }
    }

    // Sign In With Email and Password
    signInWithEmailAndPassword = async (email: string, password: string) => {
        try {
            return await auth().signInWithEmailAndPassword(email, password);
        } catch (err) {
            Alert.alert(err.code, err.message);
            throw err;
        } finally {
        }
    }

    changeUserPassword = async (oldEmail: string, newEmail: string, password: string) => {
        try {
            const userCredential = await this.signInWithEmailAndPassword(oldEmail, password);
            return userCredential.user.updateEmail(newEmail);
        } catch (err) {
            throw err;
        }
    }

    signInWithToken = async (auth, token: string) => {
        try {
            return await auth().signInWithCustomToken(auth, token);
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
    signInWithCredential = async (confirmation: any, code6Digit: string) => {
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
        return await auth().currentUser.sendEmailVerification()
    }

    // Checks if user email is verified
    checkEmailVerification = async () => {
        try {
            const user = auth().currentUser;
            await user?.reload(); // Ensure the latest user state is fetched
            if (user) {
                return user?.emailVerified;
            }
            return false;
        } catch (e) {
            throw e;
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
            Alert.alert('Error sending verification code', error.message);
            throw error;
        }
    }

    signOut = async () => {
        try {
            auth().signOut()
                .then(() => console.log('User signed out!'))
                .catch(err => console.log('signOut', err));
            await messaging().unregisterDeviceForRemoteMessages();
        } catch (e) {
            throw e;
        }
    }

}


const authService = new AuthService();
export const useAuthService = () => authService;


