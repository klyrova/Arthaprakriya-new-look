export type AuthUser = {
  id: string;
  username: string;
  email: string;
  phone: string;
  createdAt: string;
};

export type SignupCredentials = {
  username: string;
  email: string;
  password: string;
};

export type ProfileChanges = Pick<AuthUser, "username" | "email" | "phone">;

type DemoAccount = {
  user: AuthUser;
  password: string;
};

const demoAccounts = new Map<string, DemoAccount>();

const sampleUser: AuthUser = {
  id: "sample-advisor",
  username: "SampleAdvisor",
  email: "sample@arthaprakriya.demo",
  phone: "",
  createdAt: "2026-01-15T00:00:00.000Z",
};

demoAccounts.set(sampleUser.id, { user: sampleUser, password: "" });

function findAccount(identifier: string) {
  const normalizedIdentifier = identifier.trim().toLowerCase();
  return [...demoAccounts.values()].find(
    ({ user }) =>
      user.username.toLowerCase() === normalizedIdentifier ||
      user.email.toLowerCase() === normalizedIdentifier,
  );
}

export function isUsernameAvailable(username: string, exceptUserId?: string) {
  const normalizedUsername = username.trim().toLowerCase();
  return [...demoAccounts.values()].every(
    ({ user }) => user.id === exceptUserId || user.username.toLowerCase() !== normalizedUsername,
  );
}

export function isEmailAvailable(email: string, exceptUserId?: string) {
  const normalizedEmail = email.trim().toLowerCase();
  return [...demoAccounts.values()].every(
    ({ user }) => user.id === exceptUserId || user.email.toLowerCase() !== normalizedEmail,
  );
}

export async function registerDemoAccount(credentials: SignupCredentials): Promise<AuthUser> {
  if (!isUsernameAvailable(credentials.username)) {
    throw new Error("That username is already in use.");
  }
  if (!isEmailAvailable(credentials.email)) {
    throw new Error("An account already uses that email address.");
  }

  const user: AuthUser = {
    id: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    username: credentials.username.trim(),
    email: credentials.email.trim(),
    phone: "",
    createdAt: new Date().toISOString(),
  };
  demoAccounts.set(user.id, { user, password: credentials.password });
  return user;
}

export async function loginDemoAccount(identifier: string, password: string): Promise<AuthUser> {
  const account = findAccount(identifier);
  if (!account || account.password !== password) {
    throw new Error("The username/email or password is incorrect.");
  }
  return account.user;
}

export async function loginSampleAccount(): Promise<AuthUser> {
  demoAccounts.set(sampleUser.id, { user: sampleUser, password: "" });
  return sampleUser;
}

export function restoreDemoAccount(user: AuthUser) {
  if (!demoAccounts.has(user.id)) {
    demoAccounts.set(user.id, { user, password: "" });
  }
}

export function updateDemoProfile(userId: string, changes: ProfileChanges): AuthUser {
  const account = demoAccounts.get(userId);
  if (!account) {
    throw new Error("This demo account is no longer available. Use Sample login or sign up again.");
  }
  if (!isUsernameAvailable(changes.username, userId)) {
    throw new Error("That username is already in use.");
  }
  if (!isEmailAvailable(changes.email, userId)) {
    throw new Error("An account already uses that email address.");
  }

  const updatedUser = {
    ...account.user,
    username: changes.username.trim(),
    email: changes.email.trim(),
    phone: changes.phone.trim(),
  };
  demoAccounts.set(userId, { ...account, user: updatedUser });
  return updatedUser;
}
