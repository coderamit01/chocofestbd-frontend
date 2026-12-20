export type AuthArtCopy = { lead: string; highlight: string; body: string };

export const AUTH_ART: Record<"login" | "signup" | "staff", AuthArtCopy> = {
  login: {
    lead: "Your favourite chocolates are",
    highlight: "waiting.",
    body: "Log in to track your orders, see your wishlist and check out faster with your saved address.",
  },
  signup: {
    lead: "Imported chocolates, made",
    highlight: "easy.",
    body: "Create your free account to save your favourites, follow every order and check out faster next time.",
  },
  staff: {
    lead: "Run ChocoFest BD from",
    highlight: "one place.",
    body: "Log in to manage orders, payments, products and deliveries for the store.",
  },
};

export const AUTH_LOGO_SRC = "/Chocofestbd Logo.webp";
