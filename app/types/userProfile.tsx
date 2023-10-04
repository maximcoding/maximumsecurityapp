export type UserProfile = {
  tel: string;
  fcmTokens?: Record<string, string> | null;
  image?: string | null;
  location?: string;
  name?: string;
  isEmailVerified?: boolean;
}
