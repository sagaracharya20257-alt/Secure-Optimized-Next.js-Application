// src/lib/auth.js
import { randomUUID } from "crypto";

const users = [
  { id: "1", email: "user@example.com", name: "Demo User", password: "password", role: "user" },
  { id: "2", email: "admin@example.com", name: "Admin", password: "adminpass", role: "admin" }
];

export async function verifyMockUser(email, password) {
  const u = users.find(x => x.email === email && x.password === password);
  if (!u) return null;
  return { id: u.id, email: u.email, name: u.name, role: u.role };
}

// used by signup page to add a mock user (in-memory)
export function addMockUser({ email, name, password }) {
  if (users.some(u => u.email === email)) return false;
  const id = randomUUID();
  users.push({ id, email, name, password, role: "user" });
  return true;
}
