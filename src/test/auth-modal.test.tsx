import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AuthProvider } from "@/components/auth-context";
import { DiscoveryExperience } from "@/components/discovery-experience";

class TestObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe("student authentication dialog", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  afterEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    vi.unstubAllGlobals();
  });

  it("opens over the current page, switches forms, and closes without navigating away", async () => {
    vi.stubGlobal("IntersectionObserver", TestObserver);
    vi.stubGlobal("ResizeObserver", TestObserver);
    window.history.pushState(null, "", "/");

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

    window.history.back();
    await waitFor(() => expect(container.querySelector(".home-hero-section")).toBeInTheDocument());
  });

  it("opens the account menu after header login without expanding the navigation trigger", async () => {
    vi.stubGlobal("IntersectionObserver", TestObserver);
    vi.stubGlobal("ResizeObserver", TestObserver);
    window.history.pushState(null, "", "/");

    const { container } = render(
      <AuthProvider>
        <DiscoveryExperience />
      </AuthProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Open login and signup menu" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Login" }));
    fireEvent.click(await screen.findByRole("button", { name: "Sample login" }));

    expect(await screen.findByRole("menu", { name: "Account options" })).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "My Profile" })).toBeInTheDocument();
    expect(container.querySelector(".header-profile-name")).not.toBeInTheDocument();
    expect(container.querySelector(".header-profile-trigger")).not.toHaveClass("has-profile-name");
  });
});
