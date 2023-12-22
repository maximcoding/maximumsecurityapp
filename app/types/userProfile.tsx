export type UserProfile = {
  phone: string;
  email: string;
  password?: string;
  fcmTokens?: Record<string, string> | null;
  image?: string;
  location?: string;
  name?: string;
  language: string;
  lastSignInTime?: any;
  emailVerified?: boolean;
  phoneVerified?: boolean;
}
