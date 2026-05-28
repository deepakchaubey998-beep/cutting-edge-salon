"use client";

import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getFirebaseAuth, getFirebaseDb } from "./firebase";

export type UserRole = "admin" | "customer";

export type UserProfile = {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: unknown;
  loyaltyPoints?: number;
  phone?: string;
  gender?: string;
};

type AuthContextValue = {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  loginCustomer: (email: string, password: string) => Promise<void>;
  loginAdmin: (email: string, password: string) => Promise<void>;
  registerCustomer: (name: string, email: string, password: string) => Promise<void>;
  updateCustomerProfile: (updates: Pick<UserProfile, "name" | "phone" | "gender">) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function setAuthCookie(isAuthenticated: boolean) {
  if (typeof document === "undefined") return;
  document.cookie = isAuthenticated
    ? "ce-authenticated=true; path=/; max-age=2592000; SameSite=Lax"
    : "ce-authenticated=; path=/; max-age=0; SameSite=Lax";
}

async function getProfile(uid: string): Promise<UserProfile | null> {
  const db = getFirebaseDb();
  const snapshot = await getDoc(doc(db, "users", uid));
  if (!snapshot.exists()) return null;
  return snapshot.data() as UserProfile;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getFirebaseAuth();
    void setPersistence(auth, browserLocalPersistence);
    return onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthCookie(Boolean(nextUser));
      if (!nextUser) {
        setProfile(null);
        setLoading(false);
        return;
      }
      try {
        setProfile(await getProfile(nextUser.uid));
      } finally {
        setLoading(false);
      }
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      loading,
      async registerCustomer(name, email, password) {
        const auth = getFirebaseAuth();
        const db = getFirebaseDb();
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(credential.user, { displayName: name });
        const customerProfile: UserProfile = {
          uid: credential.user.uid,
          name,
          email,
          role: "customer",
          createdAt: serverTimestamp(),
          loyaltyPoints: 0
        };
        await setDoc(doc(db, "users", credential.user.uid), customerProfile);
        setProfile(customerProfile);
        setAuthCookie(true);
      },
      async loginCustomer(email, password) {
        const auth = getFirebaseAuth();
        const credential = await signInWithEmailAndPassword(auth, email, password);
        const nextProfile = await getProfile(credential.user.uid);
        if (!nextProfile) {
          await signOut(auth);
          throw new Error("Profile not found. Please register before logging in.");
        }
        if (nextProfile.role !== "customer") {
          await signOut(auth);
          throw new Error("This login is only for customers.");
        }
        setProfile(nextProfile);
        setAuthCookie(true);
      },
      async loginAdmin(email, password) {
        const auth = getFirebaseAuth();
        const credential = await signInWithEmailAndPassword(auth, email, password);
        const nextProfile = await getProfile(credential.user.uid);
        if (nextProfile?.role !== "admin") {
          await signOut(auth);
          throw new Error("Access denied. Admin accounts must be created manually in Firebase.");
        }
        setProfile(nextProfile);
        setAuthCookie(true);
      },
      async updateCustomerProfile(updates) {
        if (!user || !profile) throw new Error("You must be logged in to update your profile.");
        const db = getFirebaseDb();
        await updateDoc(doc(db, "users", user.uid), updates);
        setProfile({ ...profile, ...updates });
      },
      async logout() {
        const auth = getFirebaseAuth();
        await signOut(auth);
        setProfile(null);
        setAuthCookie(false);
      }
    }),
    [loading, profile, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
