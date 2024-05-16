import {UserRole} from "./userRole";

export type UserProfile = {
  phone: string;
  email: string;
  password?: string;
  role?: UserRole;
  fcmTokens?: Record<string, string> | null;
  image?: string;
  location?: string;
  name?: string;
  language: string;
  lastSignInTime?: any;
  emailVerified?: boolean;
  phoneVerified?: boolean;
}
