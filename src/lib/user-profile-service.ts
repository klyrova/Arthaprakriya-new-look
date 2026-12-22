import type { AuthUser } from "@/lib/auth-service";

const SESSION_PROFILE_KEY = "arthaprakriya_demo_profile";

function isAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== "object") return false;
  return (
    "id" in value &&
    typeof value.id === "string" &&
    "username" in value &&
    typeof value.username === "string" &&
    "email" in value &&
    typeof value.email === "string" &&
    "phone" in value &&
    typeof value.phone === "string" &&
    "createdAt" in value &&
    typeof value.createdAt === "string" &&
    (!("fullName" in value) || typeof value.fullName === "string") &&
    (!("region" in value) || typeof value.region === "string") &&
    (!("studyArea" in value) || typeof value.studyArea === "string")
  );
}

export function readDemoProfile(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const savedProfile = window.sessionStorage.getItem(SESSION_PROFILE_KEY);
  if (!savedProfile) return null;

  try {
    const profile: unknown = JSON.parse(savedProfile);
    if (isAuthUser(profile)) {
      return {
        ...profile,
        fullName: profile.fullName || profile.username,
        region: profile.region || "",
        studyArea: profile.studyArea || "",
      };
    }
    window.sessionStorage.removeItem(SESSION_PROFILE_KEY);
    console.warn("Discarded an invalid temporary profile session.");
    return null;
  } catch (error) {
    window.sessionStorage.removeItem(SESSION_PROFILE_KEY);
    console.error("Could not read the temporary profile session.", error);
    return null;
  }
}

export function saveDemoProfile(profile: AuthUser) {
  if (typeof window === "undefined") {
    throw new Error("Temporary demo profiles can only be saved in a browser session.");
  }
  window.sessionStorage.setItem(SESSION_PROFILE_KEY, JSON.stringify(profile));
}

export function clearDemoProfile() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(SESSION_PROFILE_KEY);
}
