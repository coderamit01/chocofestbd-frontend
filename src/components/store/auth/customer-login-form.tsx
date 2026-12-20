"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CUSTOMER_AUTH_COPY, CUSTOMER_FORGOT_PATH, GOOGLE_ERROR_FALLBACK, GOOGLE_ERROR_MESSAGES, GOOGLE_ERROR_PARAM } from "@/config/customer-auth";
import { ApiError } from "@/lib/api-client";
import { customerAuthStyles } from "@/lib/customer-auth-styles";
import { portalRedirect } from "@/lib/route-guard";
import { signInSchema, type SignInInput, type SignInValues } from "@/lib/validations/auth";
import { AuthService } from "@/services/auth.service";
import { CustomerField } from "./customer-field";
import { CustomerGoogleButton } from "./customer-google-button";
import { CustomerInput } from "./customer-input";
import { CustomerPasswordInput } from "./customer-password-input";
import { CustomerSubmitButton } from "./customer-submit-button";
import { CustomerSwitchLink } from "./customer-switch-link";

const copy = CUSTOMER_AUTH_COPY.login;

const isSignInField = (field: string): field is keyof SignInInput => field in signInSchema.shape;

export function CustomerLoginForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignInInput, unknown, SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "", rememberMe: true },
  });

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get(GOOGLE_ERROR_PARAM);
    if (code) setError("root", { type: "google", message: GOOGLE_ERROR_MESSAGES[code] ?? GOOGLE_ERROR_FALLBACK });
  }, [setError]);

  const onSubmit = async (values: SignInValues) => {
    try {
      const { data: user } = await AuthService.signIn({ ...values, portal: "customer" });
      const callbackUrl = new URLSearchParams(window.location.search).get("callbackUrl");
      router.replace(portalRedirect("customer", callbackUrl, user?.role));
      router.refresh();
    } catch (error) {
      if (error instanceof ApiError && error.fieldErrors.length > 0) {
        error.fieldErrors.forEach(({ field, message }) => {
          if (isSignInField(field)) setError(field, { message });
        });
        return;
      }
      setError("root", { message: error instanceof Error ? error.message : "Could not sign you in. Please try again." });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      {errors.root?.message && (
        <span role="alert" className="font-sans text-[13px] text-[#c43425]">
          {errors.root.message}
        </span>
      )}
      <CustomerField id="customer-email" label="Email" error={errors.email?.message}>
        <CustomerInput
          id="customer-email"
          type="email"
          autoComplete="username"
          placeholder="you@example.com"
          invalid={Boolean(errors.email)}
          {...register("email")}
        />
      </CustomerField>
      <CustomerField
        id="customer-password"
        label="Password"
        error={errors.password?.message}
        action={
          <Link href={CUSTOMER_FORGOT_PATH} className={`${customerAuthStyles.link} mb-2 text-[13px]`}>
            Forgot password?
          </Link>
        }
      >
        <CustomerPasswordInput
          id="customer-password"
          autoComplete="current-password"
          placeholder="Enter your password"
          invalid={Boolean(errors.password)}
          {...register("password")}
        />
      </CustomerField>
      <CustomerSubmitButton pending={isSubmitting} pendingLabel={copy.pending}>
        {copy.submit}
      </CustomerSubmitButton>
      <CustomerGoogleButton onError={(message) => setError("root", { message })} />
      <CustomerSwitchLink question={copy.switchQuestion} label={copy.switchLabel} href={copy.switchHref} />
    </form>
  );
}
