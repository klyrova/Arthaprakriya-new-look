import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AuthProvider } from "@/components/auth-context";
import { DiscoveryExperience } from "@/components/discovery-experience";

class TestObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe("student authentication dialog", () => {
  afterEach(() => {
    window.localStorage.clear();
    vi.unstubAllGlobals();
  });

  it("opens over the current page, switches forms, and closes without navigating away", async () => {
    vi.stubGlobal("IntersectionObserver", TestObserver);
    vi.stubGlobal("ResizeObserver", TestObserver);

    const { container } = render(
      <AuthProvider>
        <DiscoveryExperience />
      </AuthProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Open login and signup menu" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Login" }));

    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(container.querySelector(".home-hero-section")).toBeInTheDocument();
    expect(container.querySelector(".site-header")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Create a free account" }));
    expect(await screen.findByLabelText("Full name")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close account dialog" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(container.querySelector(".home-hero-section")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Help me find my college" }));
    fireEvent.click(await screen.findByRole("button", { name: "Sample login" }));
    await waitFor(() => expect(container.querySelector(".quiz-shell")).toBeInTheDocument());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
