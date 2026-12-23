import { createContext } from "react";

import type {
  AuthUser,
  ProfileChanges,
  SignupCredentials,
} from "@/lib/auth-service";

export type AuthContextValue = {
  user: AuthUser | null;
  isReady: boolean;
  signUp: (credentials: SignupCredentials) => Promise<AuthUser>;
  signIn: (identifier: string, password: string) => Promise<AuthUser>;
  signInSample: () => Promise<AuthUser>;
  updateProfile: (changes: ProfileChanges) => Promise<AuthUser>;
  isUsernameAvailable: (username: string, exceptUserId?: string) => boolean;
  isEmailAvailable: (email: string, exceptUserId?: string) => boolean;
  isPhoneAvailable: (phone: string, exceptUserId?: string) => boolean;
  signOut: () => void | Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
