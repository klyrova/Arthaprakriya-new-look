import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { LoginPage } from "@/components/auth/login-page";
import { SignupPage } from "@/components/auth/signup-page";

const noAction = vi.fn();

describe("authentication pages", () => {
  it("submits username/email and password", async () => {
    const onLogin = vi.fn().mockResolvedValue(undefined);
    const onSampleLogin = vi.fn().mockResolvedValue(undefined);
    render(
      <LoginPage
        onLogin={onLogin}
        onSampleLogin={onSampleLogin}
        onSignUp={noAction}
        onHome={noAction}
      />,
    );

    fireEvent.change(screen.getByLabelText("Username or email address"), {
      target: { value: "advisor@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "demo-password" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => expect(onLogin).toHaveBeenCalledWith("advisor@example.com", "demo-password"));
    expect(screen.getByText("Frontend demo authentication")).toBeInTheDocument();
  });

  it("runs sample login from the login page", async () => {
    const onSampleLogin = vi.fn().mockResolvedValue(undefined);
    render(
      <LoginPage
        onLogin={vi.fn()}
        onSampleLogin={onSampleLogin}
        onSignUp={noAction}
        onHome={noAction}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Sample login" }));

    await waitFor(() => expect(onSampleLogin).toHaveBeenCalledOnce());
  });

  it("rejects mismatched signup passwords before creating an account", () => {
    const onSignUp = vi.fn().mockResolvedValue(undefined);
    render(
      <SignupPage
        onSignUp={onSignUp}
        onAuthenticated={noAction}
        onLogin={noAction}
        onHome={noAction}
        isUsernameAvailable={() => true}
        isEmailAvailable={() => true}
      />,
    );

    fireEvent.change(screen.getByLabelText("Username"), { target: { value: "advisor_1" } });
    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "advisor@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "DemoPassword123" },
    });
    fireEvent.change(screen.getByLabelText("Confirm password"), {
      target: { value: "different-password" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Your passwords do not match.");
    expect(onSignUp).not.toHaveBeenCalled();
  });
});
