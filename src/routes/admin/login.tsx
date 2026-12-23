import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Eye, EyeOff, GraduationCap, Loader2, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { supabase } from "@/integrations/supabase/client";
import { SuccessToast } from "@/components/success-toast";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
  head: () => ({
    meta: [
      { title: "Admin sign in | Arthaprakriya" },
      { name: "description", content: "Secure sign in for Arthaprakriya administrators." },
    ],
  }),
});

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Enter both your admin email and password.");
      return;
    }

    setSubmitting(true);

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setSubmitting(false);
      if (signInError.status === 401 || signInError.status === 400) {
        setError(
          "Supabase rejected these credentials. Verify the email/password and confirm Email/Password sign-in is enabled in Supabase Authentication.",
        );
      } else {
        setError(signInError.message || "We couldn't sign in. Please try again.");
      }
      return;
    }

    if (!data.session) {
      setSubmitting(false);
      setError("Sign-in completed without a session. Please try again.");
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("admin_profiles")
      .select("role")
      .eq("id", data.user.id)
      .maybeSingle();

    setSubmitting(false);
    if (profileError || !profile || !["admin", "editor"].includes(profile.role)) {
      await supabase.auth.signOut();
      setError("This account does not have an admin role.");
      return;
    }

    setSuccess("Welcome back. Admin dashboard opened successfully.");
    window.setTimeout(() => navigate({ to: "/admin" }), 650);
  };

  return (
    <main className="admin-login-page">
      {success && <SuccessToast message={success} onClose={() => setSuccess("")} />}
      <header className="admin-login-header">
        <Link to="/" className="admin-login-brand" aria-label="Arthaprakriya home">
          <span className="admin-login-brand-mark">
            <img src="/arthaprakriya-butterfly-logo.jpg" alt="" />
          </span>
          <span>
            <strong>Arthaprakriya</strong>
            <small>ADMIN PORTAL</small>
          </span>
        </Link>
        <div className="admin-login-header-actions">
          <span>Student login</span>
          <Link to="/" className="admin-login-back">
            <ArrowLeft size={15} /> Back to website
          </Link>
        </div>
      </header>

      <section className="admin-login-stage" aria-labelledby="admin-login-title">
        <div className="admin-login-card">
          <aside className="admin-login-story">
            <p>CENTRAL MANAGEMENT</p>
            <h2>Manage colleges, courses &amp; matches in one place.</h2>
            <span>
              Sign in with an authorized Supabase account. Database synchronization remains
              pending until the required schema and policies are available.
            </span>
            <div className="admin-login-status">
              <ShieldCheck size={17} />
              <div>
                <strong>Secure staff access</strong>
                <small>Supabase Auth ready</small>
              </div>
            </div>
          </aside>

          <form className="admin-login-form" onSubmit={submit}>
            <div className="admin-login-mobile-story">
              <p>CENTRAL MANAGEMENT</p>
              <h2>Administrator sign in</h2>
              <span>Sign in with an authorized Supabase account.</span>
            </div>
            <div className="admin-login-form-desktop-heading">
              <h1 id="admin-login-title">Administrator sign in</h1>
              <p>Use an authorized Supabase Authentication account.</p>
            </div>

            <label>
              <span>Admin email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@arthaprakriya.com"
                autoComplete="email"
              />
            </label>

            <label>
              <span>Password</span>
              <div className="admin-login-password">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            {error && <p className="admin-login-error" role="alert">{error}</p>}

            <label className="admin-login-session">
              <input
                type="checkbox"
                checked={keepSignedIn}
                onChange={(event) => setKeepSignedIn(event.target.checked)}
              />
              <span>Keep admin session active on this browser</span>
            </label>

            <button className="admin-login-submit" type="submit" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="admin-login-spinner" size={18} /> Signing in…
                </>
              ) : (
                <>
                  Sign in to Admin Dashboard <ArrowRight size={18} />
                </>
              )}
            </button>

            <div className="admin-login-demo">
              <GraduationCap size={17} />
              <p>Use an authorized Supabase Authentication account.</p>
            </div>
          </form>
        </div>
      </section>

      <footer className="admin-login-footer">
        <span>© 2026 Arthaprakriya Advisors LLP</span>
        <span><i /> Role-based access · Supabase Auth ready</span>
      </footer>
    </main>
  );
}
