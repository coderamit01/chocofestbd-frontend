/**
 * Sends store events to Google Analytics 4 and Meta Pixel, when their tags are on the page.
 * Each call goes to both, using each one's standard event names.
 */
type TrackItem = { id: string; name: string; price: number; quantity: number };

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;
type Fbq = (command: "track", name: string, params?: Record<string, unknown>, options?: { eventID?: string }) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
  }
}

const CURRENCY = "BDT";

/** Tags load after the page is interactive, so an event fired on page load waits for them (up to 5 seconds). */
const whenLoaded = <K extends "gtag" | "fbq">(name: K, run: (tag: NonNullable<Window[K]>) => void, tries = 20) => {
  const tag = window[name];
  if (tag) run(tag as NonNullable<Window[K]>);
  else if (tries > 0) setTimeout(() => whenLoaded(name, run, tries - 1), 250);
};

const send = (ga: string, meta: string, items: TrackItem[], value: number, extra: { orderId?: string } = {}) => {
  if (typeof window === "undefined") return;

  whenLoaded("gtag", (gtag) => gtag("event", ga, {
    currency: CURRENCY,
    value,
    ...(extra.orderId && { transaction_id: extra.orderId }),
    items: items.map((item) => ({ item_id: item.id, item_name: item.name, price: item.price, quantity: item.quantity })),
  }));

  whenLoaded("fbq", (fbq) => fbq(
    "track",
    meta,
    {
      currency: CURRENCY,
      value,
      content_type: "product",
      content_ids: items.map((item) => item.id),
      contents: items.map((item) => ({ id: item.id, quantity: item.quantity, item_price: item.price })),
      num_items: items.reduce((sum, item) => sum + item.quantity, 0),
    },
    // Same ID as the server-side Purchase event, so Meta counts the order once
    extra.orderId ? { eventID: `purchase-${extra.orderId}` } : undefined,
  ));
};

const total = (items: TrackItem[]) => items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const tracking = {
  viewItem: (item: TrackItem) => send("view_item", "ViewContent", [item], item.price),
  addToCart: (item: TrackItem) => send("add_to_cart", "AddToCart", [item], item.price * item.quantity),
  beginCheckout: (items: TrackItem[]) => send("begin_checkout", "InitiateCheckout", items, total(items)),
  purchase: (orderId: string, items: TrackItem[], value: number) => send("purchase", "Purchase", items, value, { orderId }),
};

/** Accepts the bare code or the whole <meta name="google-site-verification" content="…"> tag. */
export const searchConsoleToken = (value: string) => value.match(/content=["']([^"']+)["']/)?.[1] ?? value.trim();
