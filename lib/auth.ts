"use client";

export type UserRecord = {
  id: string;
  username: string;
  password: string; // note: stored in plain text for demo only
  name?: string;
  email?: string;
};

const USERS_KEY = "imd_users_v1";
const CURRENT_KEY = "imd_current_user_v1";

function readUsers(): UserRecord[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const users = raw ? JSON.parse(raw) : [];
    // ensure a demo user exists for quick demos
    if (!users.find((u: UserRecord) => u.username === "demo")) {
      const demo: UserRecord = { id: crypto.randomUUID(), username: "demo", password: "demo", name: "Demo User", email: "demo@example.com" };
      users.push(demo);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
    return users;
  } catch {
    return [];
  }
}

function writeUsers(users: UserRecord[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function registerUser(data: { username: string; password: string; name?: string; email?: string }) {
  const users = readUsers();
  if (users.find((u) => u.username === data.username)) {
    throw new Error("Username already exists");
  }

  const user: UserRecord = {
    id: crypto.randomUUID(),
    username: data.username,
    password: data.password,
    name: data.name,
    email: data.email,
  };

  users.push(user);
  writeUsers(users);
  localStorage.setItem(CURRENT_KEY, JSON.stringify({ id: user.id }));
  return user;
}

export function loginUser(username: string, password: string) {
  const users = readUsers();
  const found = users.find((u) => u.username === username && u.password === password);
  if (!found) throw new Error("Invalid credentials");
  localStorage.setItem(CURRENT_KEY, JSON.stringify({ id: found.id }));
  return found;
}

export function logout() {
  localStorage.removeItem(CURRENT_KEY);
}

export function getCurrentUser(): UserRecord | null {
  try {
    const raw = localStorage.getItem(CURRENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { id: string };
    const users = readUsers();
    return users.find((u) => u.id === parsed.id) ?? null;
  } catch {
    return null;
  }
}

export function updateProfile(partial: Partial<UserRecord>) {
  try {
    const raw = localStorage.getItem(CURRENT_KEY);
    if (!raw) throw new Error("Not authenticated");
    const parsed = JSON.parse(raw) as { id: string };
    const users = readUsers();
    const idx = users.findIndex((u) => u.id === parsed.id);
    if (idx === -1) throw new Error("User not found");
    users[idx] = { ...users[idx], ...partial };
    writeUsers(users);
    return users[idx];
  } catch (e) {
    throw e;
  }
}
