"use client";

import { GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult } from "firebase/auth";

// Phones and tablets: the Google pop-up often opens as a blank page (especially on
// iPhone browsers such as Brave), so there we send the whole page to Google and back.
function isTouchDevice() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  if (/iPhone|iPad|iPod|Android/i.test(ua)) return true;
  return /Macintosh/i.test(ua) && navigator.maxTouchPoints > 1; // iPadOS
}

// Google refuses to show its sign-in screen inside another website (for example when
// Psych Hero is embedded in the Google Apps Script psych portal).
export function isEmbedded() {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

// Returns the signed-in user, or null when the page is leaving for Google.
export async function startGoogleSignIn(auth) {
  const provider = new GoogleAuthProvider();
  if (isTouchDevice()) {
    await signInWithRedirect(auth, provider);
    return null;
  }
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

// Call once on page load: finishes a sign-in that came back from Google.
export async function finishGoogleRedirect(auth) {
  if (isEmbedded()) return null; // no sign-in is ever started from inside a frame
  const result = await getRedirectResult(auth);
  return result ? result.user : null;
}

export function googleErrorMessage(err, verb) {
  const code = err?.code || "";
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return "";
  if (code === "auth/popup-blocked") return "Your browser blocked the Google window. Allow pop-ups for this site, then try again.";
  if (code === "auth/unauthorized-domain") return `Google ${verb} isn't enabled for this web address yet. Tell a PSYMS admin. (auth/unauthorized-domain)`;
  if (code === "auth/operation-not-allowed") return `Google ${verb} is turned off for this site. Tell a PSYMS admin. (auth/operation-not-allowed)`;
  if (code === "auth/network-request-failed") return "Network problem. Check your connection and try again.";
  return `Couldn't ${verb} with Google. Try again, or use your email and password.${code ? ` (${code})` : ""}`;
}
