import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { BrandLockup } from "@/components/brand-lockup";
import { courseOptionsByStream, supportedRegionOptions } from "@/lib/colleges";
import type { SignupCredentials } from "@/lib/auth-service";

type SignupPageProps = {
  onSignUp: (credentials: SignupCredentials) => Promise<void>;
  onAuthenticated: () => void;
  onLogin: () => void;
  onHome: () => void;
  isEmailAvailable: (email: string) => boolean;
  isPhoneAvailable: (phone: string) => boolean;
};

function messageFrom(error: unknown) {
  return error instanceof Error ? error.message : "Unable to create your account. Please try again.";
}

const studyAreaOptions = Object.keys(courseOptionsByStream);

function regionLabel(region: string) {
  if (region === "Bengaluru, Karnataka") return "Bengaluru (Karnataka)";
  if (region === "Chennai, Tamil Nadu") return "Chennai (Tamil Nadu)";
  return region;
}

export function SignupPage({
  onSignUp,
  onAuthenticated,
  onLogin,
  onHome,
  isEmailAvailable,
  isPhoneAvailable,
}: SignupPageProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState("Bengaluru, Karnataka");
  const [studyArea, setStudyArea] = useState("Engineering & Technology");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState<
    "fullName" | "phone" | "email" | "region" | "studyArea" | "password" | null
  >(null);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const onAuthenticatedRef = useRef(onAuthenticated);
  onAuthenticatedRef.current = onAuthenticated;

  useEffect(() => {
    if (!success) return;
    const timeout = window.setTimeout(() => onAuthenticatedRef.current(), 700);
    return () => window.clearTimeout(timeout);
  }, [success]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setInvalidField(null);

    if (!fullName.trim()) {
      setInvalidField("fullName");
      setError("Enter your full name.");
      return;
    }
    if (!phone.trim()) {
      setInvalidField("phone");
      setError("Enter your mobile or WhatsApp number.");
      return;
    }
    const phoneDigits = phone.replace(/\D/g, "");
    if (
      !/^\+?[\d\s().-]+$/.test(phone.trim()) ||
      phoneDigits.length < 8 ||
      phoneDigits.length > 15
    ) {
      setInvalidField("phone");
      setError("Enter a valid mobile number with 8–15 digits.");
      return;
    }
    if (!email.trim()) {
      setInvalidField("email");
      setError("Enter your email address.");
      return;
    }
    if (!region) {
      setInvalidField("region");
      setError("Choose your preferred region.");
      return;
    }
    if (!studyArea) {
      setInvalidField("studyArea");
      setError("Choose a study area.");
      return;
    }
    if (!password) {
      setInvalidField("password");
      setError("Create a password.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setInvalidField("email");
      setError("Enter a valid email address.");
      return;
    }
    if (!isEmailAvailable(email.trim())) {
      setInvalidField("email");
      setError("An account already uses that email address.");
      return;
    }
    if (!isPhoneAvailable(phone)) {
      setInvalidField("phone");
      setError("An account already uses that mobile number.");
      return;
    }
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      setInvalidField("password");
      setError("Use at least 8 characters and include at least one letter and one number.");
      return;
    }

    setBusy(true);
    try {
      await onSignUp({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        region,
        studyArea: window.innerWidth <= 620 ? "" : studyArea,
        password,
      });
      setSuccess(true);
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
          <span className="auth-home-desktop">Back to home</span>
          <span className="auth-home-mobile">Home</span>
        </button>
      </header>
      <section className="auth-card auth-card-signup" aria-labelledby="signup-title">
        <div className="auth-card-heading">
          <span className="auth-kicker">Free student account</span>
          <h1 id="signup-title">
            <span className="auth-signup-title-desktop">Create your shortlist account</span>
            <span className="auth-signup-title-mobile">Create your account</span>
          </h1>
          <p>
            <span className="auth-signup-copy-desktop">
              Save college comparisons, track admission deadlines, and connect with your regional
              counsellor.
            </span>
            <span className="auth-signup-copy-mobile">
              Save colleges, compare tuition, and connect with your regional advisor.
            </span>
          </p>
        </div>

        {success ? (
          <div className="auth-success-state" role="status">
            <CheckCircle2 size={28} aria-hidden="true" />
            <strong>Account created successfully.</strong>
            <span>Signing you in and returning you to your page…</span>
          </div>
        ) : (
          <form className="auth-form auth-signup-form" onSubmit={submit} noValidate>
            <label className="auth-field">
              <span>Full name</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Your full name"
                aria-invalid={invalidField === "fullName"}
                required
              />
            </label>

            <label className="auth-field">
              <span>Mobile / WhatsApp</span>
              <input
                type="tel"
                name="tel"
                autoComplete="tel"
                inputMode="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+91 98450 12345"
                aria-invalid={invalidField === "phone"}
                required
              />
            </label>

            <label className="auth-field auth-signup-wide">
              <span>Email address</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                aria-invalid={invalidField === "email"}
                required
              />
            </label>

            <label className="auth-field">
              <span>Preferred region</span>
              <select
                name="region"
                value={region}
                onChange={(event) => setRegion(event.target.value)}
                aria-invalid={invalidField === "region"}
                required
              >
                {supportedRegionOptions.map((option) => (
                  <option value={option} key={option}>
                    {regionLabel(option)}
                  </option>
                ))}
              </select>
            </label>

            <label className="auth-field auth-study-area-field">
              <span>Study area</span>
              <select
                name="study-area"
                value={studyArea}
                onChange={(event) => setStudyArea(event.target.value)}
                aria-invalid={invalidField === "studyArea"}
                required
              >
                {studyAreaOptions.map((option) => (
                  <option value={option} key={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <div className="auth-field auth-signup-wide">
              <label htmlFor="signup-password">Create password</label>
              <span className="auth-password-wrap">
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  name="new-password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Minimum 8 characters"
                  aria-invalid={invalidField === "password"}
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
              <p className="auth-message auth-message-error auth-signup-wide" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="auth-submit auth-signup-wide"
              disabled={busy}
            >
              {busy ? (
                <>
                  <span className="auth-spinner" aria-hidden="true" />
                  Creating account…
                </>
              ) : (
                <>
                  Create student account <ArrowRight size={17} aria-hidden="true" />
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
      <p className="auth-page-disclosure" role="note">
        Demo account only: details are not verified and stay in this browser session.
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
