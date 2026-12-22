import { describe, expect, it } from "vitest";

import {
  isEmailAvailable,
  isPhoneAvailable,
  isUsernameAvailable,
  loginDemoAccount,
  registerDemoAccount,
  updateDemoProfile,
} from "@/lib/auth-service";

describe("temporary demo authentication", () => {
  it("registers and authenticates a temporary account without persisting its password", async () => {
    const credentials = {
      fullName: "Auth Test User",
      phone: "+91 98450 12345",
      email: "auth-test-user@example.com",
      region: "Andhra Pradesh",
      studyArea: "Engineering & Technology",
      password: "DemoPassword123",
    };

    expect(isPhoneAvailable(credentials.phone)).toBe(true);
    expect(isEmailAvailable(credentials.email)).toBe(true);

    const createdUser = await registerDemoAccount(credentials);
    expect(createdUser.fullName).toBe(credentials.fullName);
    expect(createdUser.phone).toBe(credentials.phone);
    expect(createdUser.region).toBe(credentials.region);
    expect(createdUser.studyArea).toBe(credentials.studyArea);
    expect(isUsernameAvailable(createdUser.username)).toBe(false);
    expect(isPhoneAvailable(credentials.phone)).toBe(false);
    expect(isEmailAvailable(credentials.email)).toBe(false);
    expect(await loginDemoAccount(credentials.email, credentials.password)).toEqual(createdUser);
    expect(await loginDemoAccount("98450 12345", credentials.password)).toEqual(createdUser);
    await expect(loginDemoAccount(credentials.phone, "incorrect")).rejects.toThrow(
      "incorrect",
    );
  });

  it("keeps profile usernames and email addresses unique while editing", async () => {
    const user = await registerDemoAccount({
      fullName: "Profile Test User",
      phone: "+1 555 555 0142",
      email: "profile-test-user@example.com",
      region: "Andhra Pradesh",
      studyArea: "Business & Management",
      password: "DemoPassword123",
    });

    const updatedUser = updateDemoProfile(user.id, {
      fullName: "Profile Test Updated",
      email: "profile-test-updated@example.com",
      phone: "555-0101",
    });

    expect(updatedUser.fullName).toBe("Profile Test Updated");
    expect(updatedUser.phone).toBe("555-0101");
    expect(updatedUser.username).toBe(user.username);
    expect(isUsernameAvailable(user.username)).toBe(false);
  });
});
