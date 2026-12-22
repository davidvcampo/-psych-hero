"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut as fbSignOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { ensureUserProfile, watchUserProfile } from "@/lib/firestore";

const AuthContext = createContext({
  user: null,
  profile: null,
  loading: true,
  signOut: async () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let stopProfile = () => {};
    let latest = 0;
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      const run = ++latest;
      stopProfile();
      stopProfile = () => {};
      setUser(firebaseUser);
      if (!firebaseUser) {
        setProfile(null);
        setLoading(false);
        return;
      }
      try {
        const p = await ensureUserProfile(firebaseUser);
        if (run !== latest) return;
        setProfile(p);
        stopProfile = watchUserProfile(firebaseUser.uid, setProfile);
      } catch (err) {
        console.error("Couldn't load the profile", err);
      } finally {
        // never leave pages stuck on "Loading…"
        if (run === latest) setLoading(false);
      }
    });
    return () => {
      latest++;
      stopProfile();
      unsub();
    };
  }, []);

  const signOut = async () => {
    await fbSignOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
