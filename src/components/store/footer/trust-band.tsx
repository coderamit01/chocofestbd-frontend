import { Container } from "@/components/store/shared/container";
import type { FooterTrustItem } from "@/types/store-footer";
import { TrustItem } from "./trust-item";

type TrustBandProps = { items: FooterTrustItem[] };

export function TrustBand({ items }: TrustBandProps) {
  return (
    <section className="relative border-y border-store-cream-line store-grid-band after:pointer-events-none after:absolute after:inset-0 after:store-grid-vignette after:content-['']">
      <Container className="relative z-1">
        <div className="grid grid-cols-5 gap-5 py-[30px] max-[1180px]:grid-cols-3 max-[900px]:grid-cols-2 max-[900px]:gap-4 max-[900px]:py-[18px]">
          {items.map((item) => (
            <TrustItem key={item.title} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
