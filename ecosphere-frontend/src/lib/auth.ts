export type RegisteredUser = { name: string; email: string; password: string };

const USERS_KEY = "ecosphere-users";
const SESSION_KEY = "ecosphere-session";

function getUsers(): RegisteredUser[] {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) ?? "[]") as RegisteredUser[]; }
  catch { return []; }
}

export function registerUser(user: RegisteredUser) {
  const users = getUsers();
  const email = user.email.trim().toLowerCase();
  if (users.some((existingUser) => existingUser.email === email)) return { ok: false as const, error: "An account with this email already exists." };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, { ...user, email }]));
  localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email }));
  return { ok: true as const };
}

export function loginUser(email: string, password: string) {
  const user = getUsers().find((existingUser) => existingUser.email === email.trim().toLowerCase() && existingUser.password === password);
  if (!user) return { ok: false as const, error: "Incorrect email or password. Please try again." };
  localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email }));
  return { ok: true as const };
}
