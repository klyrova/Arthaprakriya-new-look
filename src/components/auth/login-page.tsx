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
      setError("Enter your email or mobile number and password.");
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
          <span className="auth-home-desktop">Back to home</span>
          <span className="auth-home-mobile">Home</span>
        </button>
      </header>
      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-card-heading">
          <span className="auth-kicker">Student portal</span>
          <h1 id="login-title">Welcome back</h1>
          <p>Sign in to access your saved colleges, match shortlist, and counsellor notes.</p>
        </div>

        <form className="auth-form" onSubmit={submit} noValidate>
          <label className="auth-field">
            <span>Email or mobile number</span>
            <input
              type="text"
              name="identifier"
              autoComplete="username"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              placeholder="Enter your email or mobile number"
              aria-invalid={Boolean(error)}
              required
            />
          </label>

          <div className="auth-field">
            <div className="auth-field-title-row">
              <label htmlFor="login-password">Password</label>
              <button
                type="button"
                className="auth-text-link"
                aria-label="Forgot password?"
                onClick={() =>
                  setNotice(
                    "Password reset is not available in this frontend demo. Use Sample login or create an account.",
                  )
                }
              >
                Forgot?
              </button>
            </div>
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
          <div className="auth-alternative-divider">
            <span>or continue with</span>
          </div>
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
            Create a free account
          </button>
        </p>
      </section>
      <p className="auth-page-disclosure" role="note">
        Demo authentication only: passwords are temporary and no email or phone is verified.
      </p>
      <footer className="auth-page-footer">
        <span className="auth-footer-desktop">
          © {new Date().getFullYear()} Arthaprakriya Advisors LLP · Personal guidance for better
          educational choices
        </span>
        <span className="auth-footer-mobile">
          © {new Date().getFullYear()} Arthaprakriya Advisors LLP
        </span>
      </footer>
    </main>
  );
}
