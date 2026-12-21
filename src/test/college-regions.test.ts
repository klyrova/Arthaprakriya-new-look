import { describe, expect, it } from "vitest";

import { colleges, supportedRegionOptions } from "@/lib/colleges";

describe("public college regions", () => {
  it("limits location options and college listings to supported regions", () => {
    expect(supportedRegionOptions).toEqual([
      "Andhra Pradesh",
      "Bengaluru, Karnataka",
      "Chennai, Tamil Nadu",
    ]);

    expect(
      colleges.every((college) => {
        const location = `${college.city}, ${college.location}`;
        return (
          location.includes("Andhra Pradesh") ||
          location.includes("Bengaluru, Karnataka") ||
          location.includes("Chennai, Tamil Nadu")
        );
      }),
    ).toBe(true);
  });
});
