import type { Metadata } from "next";
import { FaqCenter } from "@/components/store/faq/faq-center";
import { Breadcrumbs } from "@/components/store/ui/breadcrumbs";
import { PageContainer } from "@/components/store/ui/page-container";
import { FAQ_CATEGORIES } from "@/config/store-faq";
import { getStoreFaqs } from "@/services/store-faq.service";

export const metadata: Metadata = {
  title: "Help & FAQ | Chocofest BD",
  description: "Answers about delivery, payment, products, returns and gifting at ChocoFest BD.",
};

export default async function FaqPage() {
  const faqs = await getStoreFaqs();
  const entries = faqs.map(({ id, topic, question, answer }) => ({ id, topic, question, answer }));
  const categories = FAQ_CATEGORIES.filter(
    (category) => category.value === "All" || entries.some((entry) => entry.topic === category.value),
  );

  return (
    <PageContainer page>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Help & FAQ" }]} />
      <FaqCenter categories={categories} entries={entries} />
    </PageContainer>
  );
}
