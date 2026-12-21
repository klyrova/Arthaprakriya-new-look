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
});
