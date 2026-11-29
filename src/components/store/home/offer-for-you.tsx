import Image from "next/image";
import Link from "next/link";
import { HomeSection } from "@/components/store/home/home-section";
import { OfferCard } from "@/components/store/home/offer-card";
import { SectionTitle } from "@/components/store/home/section-heading";
import { OFFER_FOR_YOU } from "@/config/store-home";
import { getOfferBanner } from "@/lib/store-hero";
import { getOfferProducts } from "@/lib/store-home-products";

export async function OfferForYou() {
  const { id, title, subtitle } = OFFER_FOR_YOU;
  const [products, hero] = await Promise.all([getOfferProducts(), getOfferBanner()]);

  if (!products.length) return null;

  return (
    <HomeSection aria-labelledby={id}>
      <div className="mb-[18px] flex flex-wrap items-end justify-between gap-5">
        <div>
          <SectionTitle id={id} className="mt-2 mb-1 text-[30px] tracking-normal max-[900px]:text-[23px]">
            {title}
          </SectionTitle>
          <p className="m-0 font-sans text-sm leading-normal text-ink-2">{subtitle}</p>
        </div>
      </div>
      <div className={hero ? "grid grid-cols-2 gap-[18px]" : "grid grid-cols-1"}>
        {hero && (
        <Link
          href={hero.href}
          className="group relative block overflow-hidden rounded-[24px] bg-choco max-[1180px]:aspect-[16/10] max-[900px]:rounded-[20px]"
        >
          <Image
            src={hero.image}
            alt={hero.alt}
            width={1280}
            height={800}
            sizes="(max-width: 1320px) 50vw, 640px"
            className="block h-full w-full object-cover transition-transform duration-600 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-104"
          />
        </Link>
        )}
        <div className="grid grid-cols-2 gap-3.5 max-[900px]:grid-cols-1 max-[900px]:gap-2.5">
          {products.map((product) => (
            <OfferCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </HomeSection>
  );
}
