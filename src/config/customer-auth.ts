export const CUSTOMER_AUTH_COPY = {
  login: {
    crumb: "Sign in",
    title: "Sign in",
    description: "Welcome back. Sign in to track orders and check out faster.",
    submit: "Sign in",
    pending: "Signing in…",
    switchQuestion: "New here?",
    switchLabel: "Create an account",
    switchHref: "/signup",
  },
  signup: {
    crumb: "Create account",
    title: "Create an account",
    description: "Sign up with your email and a password.",
    submit: "Create account",
    pending: "Creating account…",
    switchQuestion: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/login",
  },
} as const;

export const CUSTOMER_PASSWORD_MIN = 8;

export const CUSTOMER_FORGOT_PATH = "/forgot-password";

export const GOOGLE_ERROR_PARAM = "error";

export const GOOGLE_ERROR_MESSAGES: Record<string, string> = {
  access_denied: "Google sign-in was cancelled.",
  account_not_linked: "This email already has an account. Sign in with your password.",
  unable_to_link_account: "Staff accounts sign in on the admin login page.",
};

export const GOOGLE_ERROR_FALLBACK = "Couldn’t sign you in with Google. Please try again.";

export const GOOGLE_UNAVAILABLE = "Google sign-in isn’t available right now. Please use your email and password.";
