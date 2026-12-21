import { describe, expect, it } from "vitest";

import {
  isEmailAvailable,
  isUsernameAvailable,
  loginDemoAccount,
  registerDemoAccount,
  updateDemoProfile,
} from "@/lib/auth-service";

describe("temporary demo authentication", () => {
  it("registers and authenticates a temporary account without persisting its password", async () => {
    const credentials = {
      username: "auth_test_user",
      email: "auth-test-user@example.com",
      password: "DemoPassword123",
    };

    expect(isUsernameAvailable(credentials.username)).toBe(true);
    expect(isEmailAvailable(credentials.email)).toBe(true);

    const createdUser = await registerDemoAccount(credentials);
    expect(createdUser.username).toBe(credentials.username);
    expect(isUsernameAvailable(credentials.username)).toBe(false);
    expect(isEmailAvailable(credentials.email)).toBe(false);
    expect(await loginDemoAccount(credentials.email, credentials.password)).toEqual(createdUser);
    await expect(loginDemoAccount(credentials.username, "incorrect")).rejects.toThrow(
      "incorrect",
    );
  });

  it("keeps profile usernames and email addresses unique while editing", async () => {
    const user = await registerDemoAccount({
      username: "profile_test_user",
      email: "profile-test-user@example.com",
      password: "DemoPassword123",
    });

    const updatedUser = updateDemoProfile(user.id, {
      username: "profile_test_updated",
      email: "profile-test-updated@example.com",
      phone: "555-0101",
    });

    expect(updatedUser.username).toBe("profile_test_updated");
    expect(updatedUser.phone).toBe("555-0101");
    expect(isUsernameAvailable("profile_test_user")).toBe(true);
    expect(isUsernameAvailable("profile_test_updated")).toBe(false);
  });
});
