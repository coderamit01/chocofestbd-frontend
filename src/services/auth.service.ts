import { apiRequest } from "@/lib/api-client";
import type { LoginPortal } from "@/config/routes";
import type { SessionUser } from "@/types/auth";

export type SignUpPayload = {
  name: string;
  email: string;
  phone?: string | undefined;
  password: string;
};

export type SignInPayload = {
  email: string;
  password: string;
  rememberMe: boolean;
  portal: LoginPortal;
};

export const AuthService = {
  signUp: (payload: SignUpPayload) =>
    apiRequest<SessionUser>("/auth/sign-up", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  signIn: (payload: SignInPayload) =>
    apiRequest<SessionUser>("/auth/sign-in", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
