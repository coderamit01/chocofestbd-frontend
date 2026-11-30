import type { Metadata } from "next";
import { AuthHeader } from "@/components/auth/auth-header";
import { AuthSwitchLink } from "@/components/auth/auth-switch-link";
import { LoginForm } from "@/components/auth/login-form";
import { ADMIN_LOGIN_PATH, LOGIN_PATH } from "@/config/routes";
import { authStyles } from "@/lib/auth-styles";

export const metadata: Metadata = {
  title: "Staff login | Chocofest BD",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className={authStyles.form}>
      <AuthHeader title="Staff Login" description="Sign in to the ChocoFest admin panel" homeHref={ADMIN_LOGIN_PATH} />
      <LoginForm portal="staff" />
      <AuthSwitchLink question="Shopping with us?" label="Customer login" href={LOGIN_PATH} />
    </div>
  );
}
