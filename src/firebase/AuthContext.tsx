import React, { createContext, useContext, useEffect, useState } from "react";
import {
  User,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./config";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isAdmin: false,
  login: async () => {},
  logout: async () => {},
});

async function checkAdminStatus(uid: string): Promise<boolean> {
  const adminDoc = await getDoc(doc(db, "admins", uid));
  return adminDoc.exists();
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const admin = await checkAdminStatus(currentUser.uid);
          if (admin) {
            setUser(currentUser);
            setIsAdmin(true);
          } else {
            await signOut(auth);
            setUser(null);
            setIsAdmin(false);
          }
        } catch {
          await signOut(auth);
          setUser(null);
          setIsAdmin(false);
        }
      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    const admin = await checkAdminStatus(credential.user.uid);
    if (!admin) {
      await signOut(auth);
      const notAuthorised = new Error(
        "This account is not authorised to access the BBC Club admin panel."
      );
      (notAuthorised as Error & { code: string }).code = "auth/not-authorised";
      throw notAuthorised;
    }
    setUser(credential.user);
    setIsAdmin(true);
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
