import { useEffect, useState, type ReactNode } from "react";

import "@/components/auth/auth.css";
import { AuthContext } from "@/components/auth-context-value";
import { supabase } from "@/integrations/supabase/client";
import {
  type AuthUser,
  type ProfileChanges,
  type SignupCredentials,
} from "@/lib/auth-service";

const toAuthUser = (id: string, email: string, profile?: {
  name?: string | null;
  email?: string | null;
  city?: string | null;
} | null): AuthUser => ({
  id,
  username: profile?.name?.toLowerCase().replace(/[^a-z0-9_]/g, "") || email.split("@")[0],
  email: profile?.email || email,
  phone: "",
  fullName: profile?.name || "",
  region: profile?.city || "",
  studyArea: "",
  createdAt: new Date().toISOString(),
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let active = true;
    const restore = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        if (active) setUser(null);
        if (active) setIsReady(true);
        return;
      }
      const { data: profile } = await supabase
        .from("students")
        .select("name,email,city")
        .eq("user_id", data.session.user.id)
        .maybeSingle();
      if (active) {
        setUser(toAuthUser(data.session.user.id, data.session.user.email ?? "", profile));
        setIsReady(true);
      }
    };
    void restore();
    const { data: subscription } = supabase.auth.onAuthStateChange(() => {
      void restore();
    });
    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  const signUp = async (credentials: SignupCredentials) => {
    const { data, error } = await supabase.auth.signUp({
      email: credentials.email.trim(),
      password: credentials.password,
      options: {
        data: {
          full_name: credentials.fullName.trim(),
          phone: credentials.phone.trim(),
          region: credentials.region,
          study_area: credentials.studyArea,
        },
      },
    });
    if (error) throw error;
    if (!data.user) throw new Error("Supabase did not create a student account.");

    if (!data.session) {
      throw new Error("Account created. Check your email to confirm it, then sign in.");
    }

    if (data.session) {
      const { data: existingProfile } = await supabase
        .from("students")
        .select("id")
        .eq("user_id", data.user.id)
        .maybeSingle();
      const profilePayload = {
        user_id: data.user.id,
        name: credentials.fullName.trim(),
        email: credentials.email.trim(),
        city: credentials.region,
      };
      const profileError = existingProfile
        ? (await supabase.from("students").update(profilePayload).eq("user_id", data.user.id)).error
        : (await supabase.from("students").insert(profilePayload)).error;
      if (profileError) throw profileError;
    }

    const newUser = toAuthUser(data.user.id, data.user.email ?? credentials.email, {
      name: credentials.fullName,
      email: credentials.email,
      city: credentials.region,
    });
    setUser(newUser);
    return newUser;
  };

  const signIn = async (identifier: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: identifier.trim(),
      password,
    });
    if (error) throw error;
    if (!data.user) throw new Error("Supabase did not return a student session.");
    const { data: profile } = await supabase
      .from("students")
      .select("name,email,city")
      .eq("user_id", data.user.id)
      .maybeSingle();
    const authenticatedUser = toAuthUser(data.user.id, data.user.email ?? identifier, profile);
    setUser(authenticatedUser);
    return authenticatedUser;
  };

  const signInSample = async () => {
    throw new Error("Sample login is unavailable. Sign in with a Supabase student account.");
  };

  const updateProfile = async (changes: ProfileChanges) => {
    if (!user) throw new Error("You need to be logged in to edit your profile.");
    const { data: session } = await supabase.auth.getSession();
    if (!session.session) throw new Error("You need to be logged in to edit your profile.");
    const { error } = await supabase
      .from("students")
      .update({ name: changes.fullName, email: changes.email })
      .eq("user_id", session.session.user.id);
    if (error) throw error;
    const updatedUser = { ...user, fullName: changes.fullName, email: changes.email, phone: changes.phone };
    setUser(updatedUser);
    return updatedUser;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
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
        isUsernameAvailable: () => true,
        isEmailAvailable: () => true,
        isPhoneAvailable: () => true,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
