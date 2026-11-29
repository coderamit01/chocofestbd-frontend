import Image from "next/image";
import type { FooterPaymentMethod, FooterSocial } from "@/types/store-footer";
import { PaymentBadges } from "./payment-badges";
import { SocialLinks } from "./social-links";

type FooterBrandProps = {
  storeName: string;
  logo: string | null;
  /** Short text under the logo, from Settings → General → Footer text */
  text: string;
  socials: FooterSocial[];
  paymentMethods: FooterPaymentMethod[];
};

export function FooterBrand({ storeName, logo, text, socials, paymentMethods }: FooterBrandProps) {
  return (
    <div className="flex flex-col gap-3.5 max-[1180px]:col-span-full max-[900px]:pb-5">
      <Image
        src={logo ?? "/brand/logo.png"}
        alt={storeName}
        width={641}
        height={360}
        className="h-16 w-auto self-start object-contain"
      />
      {text && <p className="m-0 max-w-[260px] text-[13.5px] max-[900px]:max-w-none leading-[1.6] text-ink-3">{text}</p>}
      {socials.length > 0 && <SocialLinks socials={socials} />}
      {paymentMethods.length > 0 && <PaymentBadges label="We accept" methods={paymentMethods} />}
    </div>
  );
}
