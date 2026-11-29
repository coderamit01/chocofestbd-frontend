import { Container } from "@/components/store/shared/container";
import { FOOTER_DEVELOPER, FOOTER_LEGAL_LINKS } from "@/config/store-footer";
import { toFooterContactItems, toFooterPaymentMethods, toFooterSocials, toStoreContact } from "@/lib/store-settings";
import { getStoreSettings } from "@/services/store-setting.service";
import { FooterBottomBar } from "./footer-bottom-bar";
import { FooterBrand } from "./footer-brand";
import { FooterContact } from "./footer-contact";
import { FooterLinkColumns } from "./footer-link-columns";

export async function StoreFooter() {
  const { general, social, paymentMethods, storefront } = await getStoreSettings();

  return (
    <footer className="font-sans">
      <div className="bg-white text-ink-2">
        <Container>
          <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] gap-10 pt-11 pb-10 max-[1180px]:grid-cols-3 max-[900px]:grid-cols-1 max-[900px]:gap-0 max-[900px]:pt-6 max-[900px]:pb-2">
            <FooterBrand
              storeName={general.storeName}
              logo={general.logo}
              tagline={general.tagline}
              socials={toFooterSocials(social)}
              paymentMethods={toFooterPaymentMethods(paymentMethods)}
            />
            <FooterLinkColumns groups={storefront.footerGroups} />
            <FooterContact heading="Contact" items={toFooterContactItems(toStoreContact(general))} />
          </div>
        </Container>
      </div>
      <FooterBottomBar
        brandName={general.copyright || general.storeName}
        links={FOOTER_LEGAL_LINKS}
        developer={FOOTER_DEVELOPER}
      />
    </footer>
  );
}
