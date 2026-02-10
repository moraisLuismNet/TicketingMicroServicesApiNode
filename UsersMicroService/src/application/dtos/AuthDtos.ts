import { UserRole } from "../../domain/enums";

export interface RegisterRequest {
  username: string;
  email: string;
  password: Buffer | string;
  fullName: string;
  role?: UserRole;
}

export interface LoginRequest {
  email: string;
  password: Buffer | string;
}

export interface AuthResponse {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: UserRole;
  token: string;
}
