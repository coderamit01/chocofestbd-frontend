import { CONTACT_STORE_TITLE, CONTACT_WAY_STYLES } from "@/config/store-contact";
import { FOOTER_PAYMENT_STYLES, FOOTER_SOCIAL_LINKS } from "@/config/store-footer";
import type { SocialSettings } from "@/types/setting";
import type { PublicPaymentMethod } from "@/types/store-checkout";
import type { ContactStore, ContactWay } from "@/types/store-contact";
import type { FooterContactItem, FooterPaymentMethod, FooterSocial } from "@/types/store-footer";
import type { PublicGeneralSettings, StoreContact } from "@/types/store-settings";

export const displayPhone = (phone: string) => (phone.length === 11 ? `${phone.slice(0, 5)}-${phone.slice(5)}` : phone);

export const whatsappNumber = (phone: string) => `88${phone}`;

export const copyrightName = (text: string) => text.replace(/^\s*(©|\(c\)|copyright)?\s*(\d{4}\s*)?/i, "").trim();

export const toStoreContact = (general: PublicGeneralSettings): StoreContact => ({
  storeName: general.storeName,
  phone: general.phone ? { display: displayPhone(general.phone), href: `tel:${general.phone}` } : null,
  whatsapp: general.whatsapp
    ? {
        display: displayPhone(general.whatsapp),
        href: `https://wa.me/${whatsappNumber(general.whatsapp)}`,
        number: whatsappNumber(general.whatsapp),
      }
    : null,
  email: general.email,
  hours: general.businessHours,
  address: general.address,
  mapUrl: general.mapUrl,
});

export const toFooterSocials = (social: SocialSettings): FooterSocial[] =>
  FOOTER_SOCIAL_LINKS.filter((link) => social[link.key]).map((link) => ({
    label: link.label,
    icon: link.icon,
    href: social[link.key],
  }));

export const toFooterPaymentMethods = (methods: PublicPaymentMethod[]): FooterPaymentMethod[] =>
  methods.map((method) => FOOTER_PAYMENT_STYLES[method.method] ?? { label: method.label });

export const toFooterContactItems = (contact: StoreContact): FooterContactItem[] => {
  const items: FooterContactItem[] = [];
  if (contact.phone) items.push({ label: contact.phone.display, icon: "phone", href: contact.phone.href });
  if (contact.whatsapp) items.push({ label: contact.whatsapp.display, icon: "whatsapp", href: contact.whatsapp.href, external: true });
  if (contact.email) items.push({ label: contact.email, icon: "send", href: `mailto:${contact.email}` });
  if (contact.hours) items.push({ label: contact.hours, icon: "clock" });
  return items;
};

const mapSearchHref = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export const toContactWays = (contact: StoreContact, messenger: string): ContactWay[] => {
  const ways: ContactWay[] = [];
  if (contact.phone) {
    ways.push({ ...CONTACT_WAY_STYLES.phone, detail: contact.phone.display, note: contact.hours, href: contact.phone.href });
  }
  if (contact.whatsapp) {
    ways.push({ ...CONTACT_WAY_STYLES.whatsapp, detail: contact.whatsapp.display, href: contact.whatsapp.href });
  }
  if (messenger) {
    const detail = messenger.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
    ways.push({ ...CONTACT_WAY_STYLES.messenger, detail, href: messenger });
  }
  if (contact.email) {
    ways.push({ ...CONTACT_WAY_STYLES.email, detail: contact.email, href: `mailto:${contact.email}` });
  }
  return ways;
};

export const toContactStore = (contact: StoreContact): ContactStore | null =>
  contact.address
    ? {
        mapLabel: contact.storeName,
        title: CONTACT_STORE_TITLE,
        address: contact.address,
        hours: contact.hours,
        directionsHref: contact.mapUrl || mapSearchHref(contact.address),
      }
    : null;
