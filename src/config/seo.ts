export const SEO_SITE_NAME = "ChocoFest BD";
export const SEO_LOCALE = "en_BD";
export const SEO_CURRENCY = "BDT";

export const SEO_TITLE_MAX = 65;
export const SEO_DESCRIPTION_MIN = 70;
export const SEO_DESCRIPTION_MAX = 155;
export const SEO_LIST_LIMIT = 3;

export const SEO_TITLES = {
  product: (name: string) => `${name} Price in Bangladesh`,
  category: (name: string) => `${name} Price in Bangladesh`,
  brand: (name: string) => `${name} Products Price in Bangladesh`,
  page: (title: string, page: number) => `${title} – Page ${page}`,
};

export const SEO_CLOSING_LINES = ["Cash on delivery all over Bangladesh.", "Order online from ChocoFest BD."];

export const SEO_HOME = {
  title: "Imported Chocolates, Coffee & Snacks in Bangladesh | ChocoFest BD",
  description:
    "Buy imported chocolates, coffee and snacks online in Bangladesh. Shop Lindt, Cadbury, KitKat, Amul and more at ChocoFest BD with cash on delivery.",
  heading: "Original Imported Chocolates in Bangladesh",
  intro: "Chocolates, coffee and snacks from the brands you love, with cash on delivery all over Bangladesh.",
};

export const SEO_PAGES = {
  shop: {
    path: "/shop",
    title: "Shop Imported Chocolates, Coffee & Snacks",
    description:
      "Browse every imported chocolate, coffee and snack at ChocoFest BD. Filter by brand, category and price, then order online with cash on delivery.",
  },
  offers: {
    path: "/offers",
    title: "Chocolate Offers & Coupons in Bangladesh",
    description:
      "See today’s chocolate deals and active coupon codes at ChocoFest BD. Copy a code, use it at checkout and pay cash on delivery in Bangladesh.",
  },
  brands: {
    path: "/brands",
    title: "Imported Chocolate & Coffee Brands in Bangladesh",
    description:
      "Find every chocolate and coffee brand we sell in one place. Pick a brand to see its products and prices in Bangladesh, with cash on delivery.",
  },
  newArrivals: {
    path: "/new-arrivals",
    title: "New Arrivals: Imported Chocolates & Snacks",
    description:
      "See the newest imported chocolates, coffee and snacks added to ChocoFest BD. Order online and pay cash on delivery anywhere in Bangladesh.",
  },
  contact: {
    path: "/contact",
    title: "Contact Us",
    description:
      "Need help with an order or a product? Call, WhatsApp or message ChocoFest BD and our team will help you with chocolates, delivery and payment.",
  },
  faq: {
    path: "/faq",
    title: "Help & FAQ",
    description:
      "Answers to common questions about ordering, delivery, payment, products and returns at ChocoFest BD, the imported chocolate shop in Bangladesh.",
  },
  trackOrder: {
    path: "/track-order",
    title: "Track Your Order",
    description:
      "Track your ChocoFest BD order with your order number and mobile number. See the current status and delivery progress without logging in.",
  },
} satisfies Record<string, { path: string; title: string; description: string }>;

export const NOINDEX = { index: false, follow: true };
