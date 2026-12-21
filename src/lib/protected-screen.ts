export type ProtectedScreen =
  | "quiz"
  | "loading"
  | "results"
  | "directory"
  | "details"
  | "profile"
  | "saved-courses";

export function getProtectedScreenDecision(isAuthenticated: boolean, destination: ProtectedScreen) {
  if (isAuthenticated) return { allowed: true } as const;
  return { allowed: false, redirectTo: "login" as const, destination };
}
