import type { AuthUser } from "../types";
import { MOCK_USERS } from "../data/mockUsers";

// ============================================================
// LOGIN TANPA DATABASE
// Sistem ini tidak lagi memanggil backend/API untuk login.
// Kredensial dicocokkan langsung ke data statis di
// src/data/mockUsers.ts, lalu sesi disimpan di localStorage
// supaya user tetap "login" walau halaman di-refresh.
// ============================================================

const STORAGE_KEY = "mock_auth_user";
// Simulasi delay jaringan supaya UX (loading spinner, dsb) tetap terasa natural
const FAKE_DELAY_MS = 500;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  fetchUser: async (): Promise<AuthUser | null> => {
    await delay(150);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const user = JSON.parse(raw) as AuthUser;
      return { ...user, roles: user.roles ?? [] };
    } catch {
      return null;
    }
  },

  login: async (email: string, password: string): Promise<AuthUser> => {
    await delay(FAKE_DELAY_MS);

    const found = MOCK_USERS.find(
      (u) =>
        u.email.trim().toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );

    if (!found) {
      throw new Error("Email atau password salah.");
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _password, ...safeUser } = found;
    const authUser: AuthUser = { ...safeUser, roles: safeUser.roles ?? [] };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser));
    return authUser;
  },

  logout: async (): Promise<void> => {
    await delay(150);
    localStorage.removeItem(STORAGE_KEY);
  },
};
