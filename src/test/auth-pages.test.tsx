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

    fireEvent.change(screen.getByLabelText("Email or mobile number"), {
      target: { value: "advisor@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "demo-password" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => expect(onLogin).toHaveBeenCalledWith("advisor@example.com", "demo-password"));
    expect(
      screen.getByText("Demo authentication only: passwords are temporary and no email or phone is verified."),
    ).toBeInTheDocument();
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

  it("submits student details for a new account", async () => {
    const onSignUp = vi.fn().mockResolvedValue(undefined);
    render(
      <SignupPage
        onSignUp={onSignUp}
        onAuthenticated={noAction}
        onLogin={noAction}
        onHome={noAction}
        isEmailAvailable={() => true}
        isPhoneAvailable={() => true}
      />,
    );

    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "Ananya Rao" },
    });
    fireEvent.change(screen.getByLabelText("Mobile / WhatsApp"), {
      target: { value: "+91 98450 12345" },
    });
    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "advisor@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Preferred region"), {
      target: { value: "Bengaluru, Karnataka" },
    });
    fireEvent.change(screen.getByLabelText("Study area"), {
      target: { value: "Engineering & Technology" },
    });
    fireEvent.change(screen.getByLabelText("Create password"), {
      target: { value: "DemoPassword123" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Create student account" }));

    await waitFor(() =>
      expect(onSignUp).toHaveBeenCalledWith({
        fullName: "Ananya Rao",
        phone: "+91 98450 12345",
        email: "advisor@example.com",
        region: "Bengaluru, Karnataka",
        studyArea: "Engineering & Technology",
        password: "DemoPassword123",
      }),
    );
  });

  it("rejects a phone number already in use", () => {
    render(
      <SignupPage
        onSignUp={vi.fn()}
        onAuthenticated={noAction}
        onLogin={noAction}
        onHome={noAction}
        isEmailAvailable={() => true}
        isPhoneAvailable={() => false}
      />,
    );

    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "Ananya Rao" },
    });
    fireEvent.change(screen.getByLabelText("Mobile / WhatsApp"), {
      target: { value: "+91 98450 12345" },
    });
    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "advisor@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Create password"), {
      target: { value: "DemoPassword123" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Create student account" }));

    expect(screen.getByRole("alert")).toHaveTextContent("An account already uses that mobile number.");
  });
});
