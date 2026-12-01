"use client";

import { useSyncExternalStore } from "react";

const COOLDOWN_MS = 60_000;
const LS_KEY = "contact_last_submit";

// localStorage can throw (private mode, blocked site data); treat that as "no cooldown".
function getRemainingSeconds() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return 0;
    const remaining = Math.ceil((Number(raw) + COOLDOWN_MS - Date.now()) / 1000);
    return remaining > 0 ? remaining : 0;
  } catch {
    return 0;
  }
}

// The cooldown lives in localStorage, outside React. Reading it through
// useSyncExternalStore renders 0 on the server and during hydration, then the stored
// value, so a reload mid-cooldown doesn't cause a hydration mismatch.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Ticks once a second to count down; React only re-renders when the seconds change.
  const interval = setInterval(listener, 1000);
  return () => {
    listeners.delete(listener);
    clearInterval(interval);
  };
}

function startCooldown() {
  try {
    localStorage.setItem(LS_KEY, String(Date.now()));
  } catch {
    // Without storage there is no cooldown; the server-side rate limit still applies.
  }
  listeners.forEach((listener) => listener());
}

const getServerSnapshot = () => 0;

/**
 * A 60-second cooldown after sending the contact form that survives reloads.
 * `cooldownRemaining` is the number of seconds left, 0 when sending is allowed.
 */
export const useSubmitCooldown = () => {
  const cooldownRemaining = useSyncExternalStore(subscribe, getRemainingSeconds, getServerSnapshot);

  return { cooldownRemaining, startCooldown };
};
