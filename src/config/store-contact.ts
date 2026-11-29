import type { SelectMenuOption } from "@/components/store/ui/select-menu";

export const CONTACT_WAY_STYLES = {
  phone: { icon: "phone", title: "Call us", background: "#fff5ef", color: "#ee5615" },
  whatsapp: { icon: "chat", title: "WhatsApp", note: "Fastest reply · ~5 min", background: "#e6f6ec", color: "#1f8a4c" },
  messenger: { icon: "send", title: "Messenger", note: "Reply within 15 min", background: "#e6f4ff", color: "#1769aa" },
  email: { icon: "gift", title: "Email us", note: "Reply within 24 h", background: "#fdeaf0", color: "#c2185b" },
} as const;

export const CONTACT_TOPICS = [
  "An existing order",
  "Corporate / bulk gifting",
  "Product question",
  "Return or refund",
  "Something else",
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export const CONTACT_TOPIC_OPTIONS: SelectMenuOption<ContactTopic>[] = CONTACT_TOPICS.map((topic) => ({
  value: topic,
  label: topic,
}));

export const CONTACT_STORE_TITLE = "Store & pickup point";
