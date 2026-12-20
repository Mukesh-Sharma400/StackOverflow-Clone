import { jwtDecode } from "jwt-decode";

const KEY = "Profile";

export const saveSession = (session) =>
  localStorage.setItem(KEY, JSON.stringify(session));

export const clearSession = () => localStorage.removeItem(KEY);

/** The saved login, or null when there is none or it has expired. */
export function loadSession() {
  try {
    const session = JSON.parse(localStorage.getItem(KEY));
    if (jwtDecode(session.token).exp * 1000 > Date.now()) return session;
  } catch {
    // Nothing saved, or it is unreadable.
  }
  clearSession();
  return null;
}
