/**
 * Family sign-up/session helper.
 *
 * A "family session" is just { name, code } saved in sessionStorage —
 * deliberately NOT localStorage — so it only lasts for the current
 * browser tab/window. Closing the browser (or opening a new tab) clears
 * it, meaning every fresh visit to the site requires signing in again.
 * The `code` is what scopes a family's safety data — FamilySafety
 * already keys its local fallback storage and backend calls by this
 * same code, so two different family codes never see each other's
 * check-in data.
 */
import { useEffect, useState } from "react";

export type FamilySession = { name: string; code: string };

const SESSION_KEY = "milton_family_session";

export function getFamilySession(): FamilySession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.name === "string" && typeof parsed?.code === "string" && parsed.name && parsed.code) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function setFamilySession(session: FamilySession) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {}
}

export function clearFamilySession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {}
}

/** Normalizes a family code so "milton 24", "Milton24", " milton24 " all match. */
export function normalizeFamilyCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, "");
}

/**
 * Client-only reactive read of the current family session. Returns
 * `undefined` before hydration (so callers can avoid redirect flicker /
 * SSR mismatches), then `null` if signed out, or the session if present.
 */
export function useFamilySession() {
  const [session, setSession] = useState<FamilySession | null | undefined>(undefined);

  useEffect(() => {
    setSession(getFamilySession());
  }, []);

  return session;
}
