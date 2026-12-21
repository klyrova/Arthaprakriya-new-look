import { ArrowLeft, ArrowRight, Eye, EyeOff, LogIn } from "lucide-react";
import { useState, type FormEvent } from "react";

import { BrandLockup } from "@/components/brand-lockup";

type LoginPageProps = {
  onLogin: (identifier: string, password: string) => Promise<void>;
  onSampleLogin: () => Promise<void>;
  onSignUp: () => void;
  onHome: () => void;
};

function messageFrom(error: unknown) {
  return error instanceof Error ? error.message : "Unable to sign in. Please try again.";
}

export function LoginPage({
  onLogin,
  onSampleLogin,
  onSignUp,
  onHome,
}: LoginPageProps) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");
    if (!identifier.trim() || !password) {
      setError("Enter your username or email address and password.");
      return;
    }

    setBusy(true);
    try {
      await onLogin(identifier, password);
    } catch (loginError) {
      setError(messageFrom(loginError));
      setBusy(false);
    }
  };

  const trySampleLogin = async () => {
    setError("");
    setNotice("");
    setBusy(true);
    try {
      await onSampleLogin();
    } catch (loginError) {
      setError(messageFrom(loginError));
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
      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-card-heading">
          <span className="auth-kicker">Welcome back</span>
          <h1 id="login-title">Sign in to your account</h1>
          <p>Continue your college discovery journey with Arthaprakriya Advisors.</p>
        </div>

        <div className="auth-demo-note" role="note">
          <strong>Frontend demo authentication</strong>
          <span>
            This demo is not real account security or identity verification. Passwords are kept
            only in memory and never saved to browser storage.
          </span>
        </div>

        <form className="auth-form" onSubmit={submit} noValidate>
          <label className="auth-field">
            <span>Username or email address</span>
            <input
              type="text"
              name="identifier"
              autoComplete="username"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              placeholder="Enter your username or email"
              aria-invalid={Boolean(error)}
              required
            />
          </label>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <span className="auth-password-wrap">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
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
          </div>

          <div className="auth-form-meta">
            <button
              type="button"
              className="auth-text-link"
              onClick={() =>
                setNotice(
                  "Password reset is not available in this frontend demo. Use Sample login or create an account.",
                )
              }
            >
              Forgot password?
            </button>
          </div>

          {error && (
            <p className="auth-message auth-message-error" role="alert">
              {error}
            </p>
          )}
          {notice && (
            <p className="auth-message auth-message-info" role="status">
              {notice}
            </p>
          )}

          <button type="submit" className="auth-submit" disabled={busy}>
            {busy ? (
              <>
                <span className="auth-spinner" aria-hidden="true" />
                Signing in…
              </>
            ) : (
              <>
                Sign in <ArrowRight size={17} aria-hidden="true" />
              </>
            )}
          </button>
          <button
            type="button"
            className="auth-sample-login"
            onClick={trySampleLogin}
            disabled={busy}
          >
            <LogIn size={16} aria-hidden="true" />
            Sample login
          </button>
        </form>

        <p className="auth-switch">
          New to Arthaprakriya?{" "}
          <button type="button" className="auth-text-link" onClick={onSignUp}>
            Create an account
          </button>
        </p>
      </section>
    </main>
  );
}
