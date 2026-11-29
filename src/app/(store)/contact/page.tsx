import type { Metadata } from "next";
import { ContactLocation } from "@/components/store/contact/contact-location";
import { ContactMessageCard } from "@/components/store/contact/contact-message-card";
import { ContactWays } from "@/components/store/contact/contact-ways";
import { Breadcrumbs } from "@/components/store/ui/breadcrumbs";
import { PageContainer } from "@/components/store/ui/page-container";
import { PageHero } from "@/components/store/ui/page-hero";
import { TextLink } from "@/components/store/ui/text-link";
import { toContactStore, toContactWays, toStoreContact } from "@/lib/store-settings";
import { getStoreSettings } from "@/services/store-setting.service";

export const metadata: Metadata = {
  title: "Contact us | Chocofest BD",
  description: "Call, WhatsApp, Messenger or send us a message — we reply fast.",
};

export default async function ContactPage() {
  const { general, social } = await getStoreSettings();
  const contact = toStoreContact(general);
  const ways = toContactWays(contact, social.messenger);
  const store = toContactStore(contact);

  return (
    <PageContainer page>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <PageHero
        kicker="We reply fast"
        title="How can we help?"
        description={
          <>
            Most questions are answered in our <TextLink href="/faq">FAQ</TextLink>. For anything else, reach us below
            {contact.hours ? ` — ${contact.hours}.` : "."}
          </>
        }
      />
      {ways.length > 0 && <ContactWays ways={ways} />}
      <div
        className={
          store ? "grid grid-cols-[1fr_400px] items-start gap-5 max-[900px]:grid-cols-1" : "grid grid-cols-1 items-start gap-5"
        }
      >
        <ContactMessageCard />
        {store && <ContactLocation store={store} />}
      </div>
    </PageContainer>
  );
}
