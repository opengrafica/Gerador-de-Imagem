import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  getSessionUser,
  signIn as storeSignIn,
  signOut as storeSignOut,
  signUp as storeSignUp,
  subscribeStore,
} from "@/lib/store";
import type { UserRecord } from "@/types";

const AuthContext = createContext<{
  user: UserRecord | null;
  signIn: (email: string, password: string) => UserRecord;
  signUp: (input: {
    email: string;
    fullName: string;
    phone?: string;
    password: string;
  }) => UserRecord;
  signOut: () => void;
} | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const user = useSyncExternalStore(subscribeStore, getSessionUser, () => null);

  const value = useMemo(
    () => ({
      user,
      signIn: storeSignIn,
      signUp: storeSignUp,
      signOut: storeSignOut,
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth fora do provider");
  return ctx;
}
