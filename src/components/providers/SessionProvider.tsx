"use client";
import { createContext, useContext, ReactNode } from "react";
export interface SessionUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: "STUDENT" | "MENTOR" | "ADMIN";
}
const SessionContext = createContext<SessionUser | null>(null);
export function SessionProvider({
  user,
  children,
}: {
  user: SessionUser | null;
  children: ReactNode;
}) {
  return (
    <SessionContext.Provider value={user}>
      {children}
    </SessionContext.Provider>
  );
}
export function useSession(): SessionUser | null {
  return useContext(SessionContext);
}
