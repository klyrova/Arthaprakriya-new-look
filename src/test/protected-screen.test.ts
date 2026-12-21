import { describe, expect, it } from "vitest";

import { getProtectedScreenDecision } from "@/lib/protected-screen";

describe("protected screen navigation", () => {
  it("allows authenticated visitors to continue to their requested screen", () => {
    expect(getProtectedScreenDecision(true, "directory")).toEqual({ allowed: true });
  });

  it("redirects unauthenticated visitors to login with their requested screen preserved", () => {
    expect(getProtectedScreenDecision(false, "details")).toEqual({
      allowed: false,
      redirectTo: "login",
      destination: "details",
    });
  });
});
