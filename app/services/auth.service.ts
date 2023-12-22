import {auth} from "../../firebase.config";
import {FirebaseAuthTypes} from "@react-native-firebase/auth";
import MultiFactorInfo = FirebaseAuthTypes.MultiFactorInfo;
import MultiFactorSession = FirebaseAuthTypes.MultiFactorSession;
import PhoneMultiFactorEnrollInfoOptions = FirebaseAuthTypes.PhoneMultiFactorEnrollInfoOptions;


interface IAuthService {
  sendPasswordResetEmail: (email: string) => Promise<any>;
  verifyPasswordResetCode: (code: string) => Promise<any>;
  confirmPasswordReset: (code: string, newPassword: string) => Promise<any>;
  signInWithEmailAndPassword: (email: string, password: string) => Promise<any>;
  createUserWithEmailAndPassword: (email: string, password: string) => Promise<any>;
}


class AuthService implements IAuthService {

  constructor() {
  }

  signInWithPhoneNumber = async (phone: string) => {
    try {
      return await auth().signInWithPhoneNumber(phone);
    } catch (err) {
      throw err;
    } finally {
    }
  }
  verifyPhoneNumber = async (phone: string) => {
    try {
      return await auth().verifyPhoneNumber(phone);
    } catch (err) {
      throw err;
    } finally {
    }
  }
  verifyPhoneNumberWithMultiFactorInfo = async (hint: MultiFactorInfo, session: MultiFactorSession) => {
    try {
      return await auth().verifyPhoneNumberWithMultiFactorInfo(hint, session);
    } catch (err) {
      throw err;
    } finally {
    }
  }
  verifyPhoneNumberForMultiFactor = async (info: PhoneMultiFactorEnrollInfoOptions) => {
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
  signInWithEmailAndPassword = async (email: string, password: string) => {
    try {
      return await auth().signInWithEmailAndPassword(email, password);
    } catch (err) {
      throw err;
    } finally {
    }
  }
  createUserWithEmailAndPassword = async (email: string, password: string) => {
    try {
      return await auth().createUserWithEmailAndPassword(email, password);
    } catch (err) {
      throw err
    } finally {
    }
  }

}

const authService = new AuthService();
export const useAuthService = () => authService;


