"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { CUSTOMER_AUTH_COPY } from "@/config/customer-auth";
import { ApiError } from "@/lib/api-client";
import { customerAuthStyles } from "@/lib/customer-auth-styles";
import { passwordHint } from "@/lib/customer-auth";
import { homeFor } from "@/lib/route-guard";
import { signUpSchema, type SignUpInput, type SignUpValues } from "@/lib/validations/auth";
import { AuthService } from "@/services/auth.service";
import { CustomerField } from "./customer-field";
import { CustomerInput } from "./customer-input";
import { CustomerPasswordInput } from "./customer-password-input";
import { CustomerPhoneInput } from "./customer-phone-input";
import { CustomerSubmitButton } from "./customer-submit-button";
import { CustomerSwitchLink } from "./customer-switch-link";

const copy = CUSTOMER_AUTH_COPY.signup;

const isSignUpField = (field: string): field is keyof SignUpInput => field in signUpSchema.shape;

export function CustomerSignupForm() {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput, unknown, SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", phone: "", password: "" },
  });

  const password = useWatch({ control, name: "password" });
  const phoneField = register("phone", {
    onChange: (event) => {
      event.target.value = event.target.value.replace(/\D/g, "").slice(0, 11);
    },
  });

  const onSubmit = async (values: SignUpValues) => {
    try {
      const { data: user } = await AuthService.signUp(values);
      router.replace(homeFor(user?.role));
      router.refresh();
    } catch (error) {
      if (error instanceof ApiError && error.fieldErrors.length > 0) {
        error.fieldErrors.forEach(({ field, message }) => {
          if (isSignUpField(field)) setError(field, { message });
        });
        return;
      }
      setError("root", { message: error instanceof Error ? error.message : "Could not create your account. Please try again." });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      {errors.root?.message && (
        <span role="alert" className="font-sans text-[13px] text-[#c43425]">
          {errors.root.message}
        </span>
      )}
      <CustomerField id="signup-name" label="Full name" error={errors.name?.message}>
        <CustomerInput
          id="signup-name"
          autoComplete="name"
          placeholder="e.g. Tanjila Rahman"
          invalid={Boolean(errors.name)}
          {...register("name")}
        />
      </CustomerField>
      <CustomerField id="signup-email" label="Email" error={errors.email?.message}>
        <CustomerInput
          id="signup-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          invalid={Boolean(errors.email)}
          {...register("email")}
        />
      </CustomerField>
      <CustomerField id="signup-phone" label="Mobile number" note="for delivery updates" error={errors.phone?.message}>
        <CustomerPhoneInput
          id="signup-phone"
          autoComplete="tel-national"
          placeholder="01XXXXXXXXX"
          invalid={Boolean(errors.phone)}
          {...phoneField}
        />
      </CustomerField>
      <CustomerField id="signup-password" label="Password">
        <CustomerPasswordInput
          id="signup-password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          invalid={Boolean(errors.password)}
          {...register("password")}
        />
        <span
          id="signup-password-error"
          aria-live="polite"
          className={cn("mt-1.5 block font-sans text-[12.5px]", errors.password ? "text-[#c43425]" : "text-[#8a7f79]")}
        >
          {passwordHint(password)}
        </span>
      </CustomerField>
      <CustomerSubmitButton pending={isSubmitting} pendingLabel={copy.pending}>
        {copy.submit}
      </CustomerSubmitButton>
      <p className="m-0 text-center font-sans text-[12.5px] leading-[1.55] text-[#8a7f79]">
        By creating an account you agree to our{" "}
        <Link href="/terms" className="text-[#5f5450]">
          terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="text-[#5f5450]">
          privacy policy
        </Link>
        .
      </p>
      <CustomerSwitchLink question={copy.switchQuestion} label={copy.switchLabel} href={copy.switchHref} />
    </form>
  );
}
