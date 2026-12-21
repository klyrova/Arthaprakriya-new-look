import { ArrowLeft, ArrowRight, BookOpen, Heart, LogOut, Save, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";

import type { AuthUser, ProfileChanges } from "@/lib/auth-service";

type ProfilePageProps = {
  user: AuthUser;
  onSave: (changes: ProfileChanges) => Promise<void>;
  onViewSavedColleges: () => void;
  onViewSavedCourses: () => void;
  onLogout: () => void;
  onHome: () => void;
};

function messageFrom(error: unknown) {
  return error instanceof Error ? error.message : "Unable to save your profile. Please try again.";
}

export function ProfilePage({
  user,
  onSave,
  onViewSavedColleges,
  onViewSavedCourses,
  onLogout,
  onHome,
}: ProfilePageProps) {
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const cancelChanges = () => {
    setUsername(user.username);
    setEmail(user.email);
    setPhone(user.phone);
    setError("");
    setNotice("");
    setEditing(false);
  };

  const saveChanges = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");
    if (!username.trim() || !email.trim()) {
      setError("Username and email address are required.");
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

    setBusy(true);
    try {
      await onSave({ username: username.trim(), email: email.trim(), phone: phone.trim() });
      setNotice("Profile changes saved for this demo session.");
      setEditing(false);
    } catch (saveError) {
      setError(messageFrom(saveError));
    } finally {
      setBusy(false);
    }
  };

  const createdDate = new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(user.createdAt));

  return (
    <main className="auth-page auth-profile-page">
      <header className="auth-page-header">
        <button type="button" className="auth-back-link" onClick={onHome}>
          <ArrowLeft size={16} aria-hidden="true" />
          Back to home
        </button>
        <button type="button" className="auth-header-logout" onClick={onLogout}>
          <LogOut size={16} aria-hidden="true" />
          Log out
        </button>
      </header>

      <section className="auth-profile-card" aria-labelledby="profile-title">
        <div className="auth-profile-heading">
          <span className="auth-profile-avatar" aria-hidden="true">
            <UserRound size={25} />
          </span>
          <div>
            <span className="auth-kicker">Your account</span>
            <h1 id="profile-title">My profile</h1>
            <p>Manage your Arthaprakriya demo profile and saved items.</p>
          </div>
        </div>

        <div className="auth-profile-note" role="note">
          Temporary demo profile. Details stay in this browser session and are not verified.
        </div>

        <section className="auth-account-section" aria-labelledby="account-info-title">
          <div className="auth-section-heading">
            <div>
              <span className="auth-kicker">Account information</span>
              <h2 id="account-info-title">Personal details</h2>
            </div>
            {!editing && (
              <button
                type="button"
                className="auth-outline-button"
                onClick={() => {
                  setNotice("");
                  setEditing(true);
                }}
              >
                Edit profile
              </button>
            )}
          </div>

          <form className="auth-form auth-profile-form" onSubmit={saveChanges}>
            <label className="auth-field">
              <span>Username</span>
              <input
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                readOnly={!editing}
                autoComplete="username"
              />
            </label>
            <label className="auth-field">
              <span>Email address</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                readOnly={!editing}
                autoComplete="email"
              />
            </label>
            <label className="auth-field">
              <span>Phone number <small>Optional</small></span>
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                readOnly={!editing}
                autoComplete="tel"
                placeholder="Add a phone number"
              />
            </label>
            <div className="auth-profile-date">
              <span>Account created</span>
              <strong>{createdDate}</strong>
            </div>

            {error && (
              <p className="auth-message auth-message-error" role="alert">
                {error}
              </p>
            )}
            {notice && (
              <p className="auth-message auth-message-success" role="status">
                {notice}
              </p>
            )}

            {editing && (
              <div className="auth-profile-actions">
                <button type="button" className="auth-outline-button" onClick={cancelChanges}>
                  Cancel changes
                </button>
                <button type="submit" className="auth-submit auth-save-button" disabled={busy}>
                  {busy ? "Saving…" : "Save changes"}
                  <Save size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </form>
        </section>

        <section className="auth-profile-shortcuts" aria-label="Saved items">
          <button type="button" onClick={onViewSavedColleges}>
            <Heart size={19} aria-hidden="true" />
            <span>
              <strong>My saved colleges</strong>
              <small>Review your college shortlist</small>
            </span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>
          <button type="button" onClick={onViewSavedCourses}>
            <BookOpen size={19} aria-hidden="true" />
            <span>
              <strong>My saved courses</strong>
              <small>See courses you have saved</small>
            </span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </section>

        <button type="button" className="auth-logout-link" onClick={onLogout}>
          <LogOut size={16} aria-hidden="true" />
          Log out
        </button>
      </section>
    </main>
  );
}
