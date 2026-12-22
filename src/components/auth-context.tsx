import { useEffect, useState, type ReactNode } from "react";

import "@/components/auth/auth.css";
import { AuthContext } from "@/components/auth-context-value";
import {
  isEmailAvailable,
  isPhoneAvailable,
  isUsernameAvailable,
  loginDemoAccount,
  loginSampleAccount,
  registerDemoAccount,
  restoreDemoAccount,
  updateDemoProfile,
  type AuthUser,
  type ProfileChanges,
  type SignupCredentials,
} from "@/lib/auth-service";
import {
  clearDemoProfile,
  readDemoProfile,
  saveDemoProfile,
} from "@/lib/user-profile-service";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const savedProfile = readDemoProfile();
      if (savedProfile) restoreDemoAccount(savedProfile);
      setUser(savedProfile);
    } catch (error) {
      console.error("Could not restore the temporary demo profile.", error);
    } finally {
      setIsReady(true);
    }
  }, []);

  const signUp = async (credentials: SignupCredentials) => {
    const newUser = await registerDemoAccount(credentials);
    saveDemoProfile(newUser);
    setUser(newUser);
    return newUser;
  };

  const signIn = async (identifier: string, password: string) => {
    const authenticatedUser = await loginDemoAccount(identifier, password);
    saveDemoProfile(authenticatedUser);
    setUser(authenticatedUser);
    return authenticatedUser;
  };

  const signInSample = async () => {
    const sampleAccount = await loginSampleAccount();
    saveDemoProfile(sampleAccount);
    setUser(sampleAccount);
    return sampleAccount;
  };

  const updateProfile = async (changes: ProfileChanges) => {
    if (!user) throw new Error("You need to be logged in to edit your profile.");
    const updatedUser = updateDemoProfile(user.id, changes);
    saveDemoProfile(updatedUser);
    setUser(updatedUser);
    return updatedUser;
  };

  const signOut = () => {
    setUser(null);
    try {
      clearDemoProfile();
    } catch (error) {
      console.error("Could not clear the temporary demo profile from this browser session.", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isReady,
        signUp,
        signIn,
        signInSample,
        updateProfile,
        isUsernameAvailable,
        isEmailAvailable,
        isPhoneAvailable,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
