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
