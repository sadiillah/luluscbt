// Akun login tanpa database (hardcoded di frontend)
// Ganti / tambah akun di sini sesuai kebutuhan.
import type { UserRole } from "../types";

export interface MockUser {
  id: number;
  name: string;
  email: string;
  password: string; // plain text karena tanpa database (hanya untuk demo/testing)
  photo: string;
  gender: "male" | "female";
  roles: UserRole[];
}

export const MOCK_USERS: MockUser[] = [
  {
    id: 1,
    name: "Admin Utama",
    email: "admin@jawaracbt.test",
    password: "admin123",
    photo: "",
    gender: "male",
    roles: ["manager"], // "manager" = role admin di aplikasi ini
  },
  {
    id: 2,
    name: "Guru Contoh",
    email: "teacher@jawaracbt.test",
    password: "teacher123",
    photo: "",
    gender: "male",
    roles: ["teacher"],
  },
  {
    id: 3,
    name: "Siswa Contoh",
    email: "student@jawaracbt.test",
    password: "student123",
    photo: "",
    gender: "female",
    roles: ["student"],
  },
];
