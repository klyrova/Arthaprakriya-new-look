import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";

import { BrandLockup } from "@/components/brand-lockup";
import type { SignupCredentials } from "@/lib/auth-service";

type SignupPageProps = {
  onSignUp: (credentials: SignupCredentials) => Promise<void>;
  onAuthenticated: () => void;
  onLogin: () => void;
  onHome: () => void;
  isUsernameAvailable: (username: string) => boolean;
  isEmailAvailable: (email: string) => boolean;
};

function messageFrom(error: unknown) {
  return error instanceof Error ? error.message : "Unable to create your account. Please try again.";
}

export function SignupPage({
  onSignUp,
  onAuthenticated,
  onLogin,
  onHome,
  isUsernameAvailable,
  isEmailAvailable,
}: SignupPageProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [usernameNotice, setUsernameNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);

  const checkUsername = () => {
    const trimmedUsername = username.trim();
    if (trimmedUsername.length < 3) {
      setUsernameNotice("");
      return;
    }
    setUsernameNotice(
      isUsernameAvailable(trimmedUsername)
        ? "Username is available."
        : "That username is already in use.",
    );
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Complete all fields to create your account.");
      return;
    }
    if (!/^[a-zA-Z0-9_]{3,24}$/.test(username.trim())) {
      setError("Username must be 3–24 characters using letters, numbers, or underscores.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (!isUsernameAvailable(username.trim())) {
      setUsernameNotice("That username is already in use.");
      setError("Choose a different username.");
      return;
    }
    if (!isEmailAvailable(email.trim())) {
      setError("An account already uses that email address.");
      return;
    }
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      setError("Use at least 8 characters and include at least one letter and one number.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      await onSignUp({ username: username.trim(), email: email.trim(), password });
      setSuccess(true);
      window.setTimeout(onAuthenticated, 700);
    } catch (signupError) {
      setError(messageFrom(signupError));
      setBusy(false);
    }
  };

  return (
    <main className="auth-page">
      <header className="auth-page-header">
        <BrandLockup onClick={onHome} />
        <button type="button" className="auth-back-link" onClick={onHome}>
          <ArrowLeft size={16} aria-hidden="true" />
          Back to home
        </button>
      </header>
      <section className="auth-card" aria-labelledby="signup-title">
        <div className="auth-card-heading">
          <span className="auth-kicker">Start your journey</span>
          <h1 id="signup-title">Create your account</h1>
          <p>Save your shortlist and get a more personal college discovery experience.</p>
        </div>

        <div className="auth-demo-note" role="note">
          <strong>Temporary frontend demo</strong>
          <span>
            This is not real account security or email verification. Your password is kept only in
            memory and is never written to browser storage.
          </span>
        </div>

        {success ? (
          <div className="auth-success-state" role="status">
            <CheckCircle2 size={28} aria-hidden="true" />
            <strong>Account created successfully.</strong>
            <span>Signing you in and returning you to your page…</span>
          </div>
        ) : (
          <form className="auth-form" onSubmit={submit} noValidate>
            <label className="auth-field">
              <span>Username</span>
              <input
                type="text"
                name="username"
                autoComplete="username"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  setUsernameNotice("");
                }}
                onBlur={checkUsername}
                placeholder="Choose a username"
                aria-invalid={Boolean(error && !username.trim())}
                required
              />
              {usernameNotice && (
                <small
                  className={
                    usernameNotice.startsWith("Username is") ? "auth-field-success" : "auth-field-error"
                  }
                  role="status"
                >
                  {usernameNotice}
                </small>
              )}
            </label>

            <label className="auth-field">
              <span>Email address</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(error && !email.trim())}
                required
              />
            </label>

            <div className="auth-field">
              <label htmlFor="signup-password">Password</label>
              <span className="auth-password-wrap">
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  name="new-password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 8 characters"
                  required
                />
                <button
                  type="button"
                  className="auth-password-toggle"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
              <small className="auth-field-hint">Use at least 8 characters, including a letter and a number.</small>
            </div>

            <div className="auth-field">
              <label htmlFor="signup-confirm-password">Confirm password</label>
              <span className="auth-password-wrap">
                <input
                  id="signup-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirm-password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Enter your password again"
                  required
                />
                <button
                  type="button"
                  className="auth-password-toggle"
                  aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                  onClick={() => setShowConfirmPassword((visible) => !visible)}
                >
                  {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </div>

            {error && (
              <p className="auth-message auth-message-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="auth-submit" disabled={busy}>
              {busy ? (
                <>
                  <span className="auth-spinner" aria-hidden="true" />
                  Creating account…
                </>
              ) : (
                <>
                  Create account <ArrowRight size={17} aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        )}

        <p className="auth-switch">
          Already have an account?{" "}
          <button type="button" className="auth-text-link" onClick={onLogin}>
            Sign in
          </button>
        </p>
      </section>
    </main>
  );
}
