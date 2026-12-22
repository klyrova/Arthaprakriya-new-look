import { afterEach, describe, expect, it } from "vitest";

import {
  clearDemoProfile,
  readDemoProfile,
  saveDemoProfile,
} from "@/lib/user-profile-service";

const demoProfile = {
  id: "profile-test",
  username: "profile_test",
  email: "profile-test@example.com",
  phone: "",
  fullName: "Profile Test",
  region: "",
  studyArea: "",
  createdAt: "2026-01-01T00:00:00.000Z",
};

afterEach(() => {
  clearDemoProfile();
});

describe("temporary user profile service", () => {
  it("persists profile data for this browser session without storing a password", () => {
    saveDemoProfile(demoProfile);

    expect(readDemoProfile()).toEqual(demoProfile);
    const storedSession = window.sessionStorage.getItem("arthaprakriya_demo_profile");
    expect(storedSession).not.toContain("password");
    expect(window.localStorage.length).toBe(0);
  });

  it("fills optional student fields when restoring an older demo profile", () => {
    window.sessionStorage.setItem(
      "arthaprakriya_demo_profile",
      JSON.stringify({
        id: "legacy-profile",
        username: "legacy_student",
        email: "legacy@example.com",
        phone: "",
        createdAt: "2026-01-01T00:00:00.000Z",
      }),
    );

    expect(readDemoProfile()).toMatchObject({
      fullName: "legacy_student",
      region: "",
      studyArea: "",
    });
  });
});
