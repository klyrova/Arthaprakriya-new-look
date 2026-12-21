import { ArrowLeft, ArrowRight, BookOpen, Heart, X } from "lucide-react";

type SavedCoursesPageProps = {
  courses: string[];
  onRemove: (course: string) => void;
  onBrowse: () => void;
  onProfile: () => void;
};

export function SavedCoursesPage({
  courses,
  onRemove,
  onBrowse,
  onProfile,
}: SavedCoursesPageProps) {
  return (
    <main className="auth-page auth-saved-courses-page">
      <header className="auth-page-header">
        <button type="button" className="auth-back-link" onClick={onProfile}>
          <ArrowLeft size={16} aria-hidden="true" />
          Back to profile
        </button>
        <span className="auth-session-label">Temporary demo account</span>
      </header>
      <section className="auth-profile-card" aria-labelledby="saved-courses-title">
        <div className="auth-profile-heading">
          <span className="auth-profile-avatar" aria-hidden="true">
            <BookOpen size={24} />
          </span>
          <div>
            <span className="auth-kicker">Your shortlist</span>
            <h1 id="saved-courses-title">My saved courses</h1>
            <p>Keep the programmes you are considering together in one place.</p>
          </div>
        </div>

        {courses.length ? (
          <ul className="auth-saved-course-list">
            {courses.map((course) => (
              <li key={course}>
                <span className="auth-course-icon">
                  <Heart size={17} fill="currentColor" aria-hidden="true" />
                </span>
                <strong>{course}</strong>
                <button
                  type="button"
                  className="auth-remove-course"
                  aria-label={`Remove ${course} from saved courses`}
                  onClick={() => onRemove(course)}
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="auth-empty-state">
            <span className="auth-empty-icon">
              <BookOpen size={24} aria-hidden="true" />
            </span>
            <h2>No saved courses yet</h2>
            <p>Browse courses and use the heart button to add programmes to your shortlist.</p>
            <button type="button" className="auth-submit" onClick={onBrowse}>
              Browse courses <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
