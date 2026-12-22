export type AuthUser = {
  id: string;
  username: string;
  email: string;
  phone: string;
  fullName: string;
  region: string;
  studyArea: string;
  createdAt: string;
};

export type SignupCredentials = {
  fullName: string;
  phone: string;
  email: string;
  region: string;
  studyArea: string;
  password: string;
};

export type ProfileChanges = Pick<AuthUser, "fullName" | "email" | "phone">;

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
  fullName: "Sample Advisor",
  region: "",
  studyArea: "",
  createdAt: "2026-01-15T00:00:00.000Z",
};

demoAccounts.set(sampleUser.id, { user: sampleUser, password: "" });

function findAccount(identifier: string) {
  const normalizedIdentifier = identifier.trim().toLowerCase();
  const phoneDigits = normalizePhone(identifier);
  return [...demoAccounts.values()].find(
    ({ user }) =>
      user.username.toLowerCase() === normalizedIdentifier ||
      user.email.toLowerCase() === normalizedIdentifier ||
      (phoneDigits.length >= 8 && normalizePhone(user.phone) === phoneDigits),
  );
}

function normalizePhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
}

function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return /^\+?[\d\s().-]+$/.test(phone.trim()) && digits.length >= 8 && digits.length <= 15;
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

export function isPhoneAvailable(phone: string, exceptUserId?: string) {
  const normalizedPhone = normalizePhone(phone);
  if (!normalizedPhone) return true;
  return [...demoAccounts.values()].every(
    ({ user }) => user.id === exceptUserId || normalizePhone(user.phone) !== normalizedPhone,
  );
}

function createUsername(fullName: string, email: string) {
  const preferred = fullName.toLowerCase().replace(/[^a-z0-9_]/g, "");
  const emailName = email.split("@")[0].toLowerCase().replace(/[^a-z0-9_]/g, "");
  const base = (preferred || emailName || "student").slice(0, 20);
  let suffix = 1;
  let username = base.length >= 3 ? base : `student${base}`;
  while (!isUsernameAvailable(username)) {
    suffix += 1;
    username = `${base.slice(0, 24 - String(suffix).length)}${suffix}`;
  }
  return username;
}

export async function registerDemoAccount(credentials: SignupCredentials): Promise<AuthUser> {
  if (!credentials.fullName.trim()) {
    throw new Error("Enter your full name.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(credentials.email.trim())) {
    throw new Error("Enter a valid email address.");
  }
  if (!isValidPhone(credentials.phone)) {
    throw new Error("Enter a valid mobile number with 8–15 digits.");
  }
  if (!isEmailAvailable(credentials.email)) {
    throw new Error("An account already uses that email address.");
  }
  if (!isPhoneAvailable(credentials.phone)) {
    throw new Error("An account already uses that mobile number.");
  }

  const user: AuthUser = {
    id: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    username: createUsername(credentials.fullName, credentials.email),
    email: credentials.email.trim(),
    phone: credentials.phone.trim(),
    fullName: credentials.fullName.trim(),
    region: credentials.region,
    studyArea: credentials.studyArea,
    createdAt: new Date().toISOString(),
  };
  demoAccounts.set(user.id, { user, password: credentials.password });
  return user;
}

export async function loginDemoAccount(identifier: string, password: string): Promise<AuthUser> {
  const account = findAccount(identifier);
  if (!account || account.password !== password) {
    throw new Error("The email, mobile number, or password is incorrect.");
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
  if (!isEmailAvailable(changes.email, userId)) {
    throw new Error("An account already uses that email address.");
  }
  if (!isPhoneAvailable(changes.phone, userId)) {
    throw new Error("An account already uses that mobile number.");
  }

  const updatedUser = {
    ...account.user,
    fullName: changes.fullName.trim(),
    email: changes.email.trim(),
    phone: changes.phone.trim(),
  };
  demoAccounts.set(userId, { ...account, user: updatedUser });
  return updatedUser;
}
