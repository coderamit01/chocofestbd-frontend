import { AuthHeader } from "@/components/auth/auth-header";
import { AuthSwitchLink } from "@/components/auth/auth-switch-link";
import { LoginForm } from "@/components/auth/login-form";
import { authStyles } from "@/lib/auth-styles";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("Login | ChocoFest BD");

export default function LoginPage() {
  return (
    <div className={authStyles.form}>
      <AuthHeader title="Welcome Back" description="Please login to your account" />
      <LoginForm />
      <AuthSwitchLink question="Don’t have an account?" label="Signup" href="/signup" />
    </div>
  );
}
