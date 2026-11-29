import { Icon } from "@/components/shared/icon";
import type { StoreContact } from "@/types/store-settings";

const buttonClass =
  "flex h-[46px] items-center justify-center gap-2 rounded-xl font-sans text-sm leading-none font-semibold no-underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand/35";

export function OrderHelpCard({ contact }: { contact: StoreContact }) {
  const { whatsapp, phone, hours } = contact;
  if (!whatsapp && !phone) return null;

  return (
    <section className="rounded-[24px] border border-[#ffdcc8] bg-[#fff5ef] p-6 max-[900px]:rounded-[20px] max-[900px]:p-[18px]">
      <h2 className="mt-0 mb-2 font-heading text-[19px] leading-[1.2] font-semibold text-choco">Need help with this order?</h2>
      {hours && <p className="mt-0 mb-4 text-[13.5px] text-[#7a5a4c]">Our team is available {hours}.</p>}
      <div className="grid grid-cols-2 gap-2.5">
        {whatsapp && (
          <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className={`${buttonClass} bg-[#1fa855] text-white hover:bg-[#178a45]`}>
            <Icon name="whatsapp" size={17} strokeWidth={1.8} />
            WhatsApp
          </a>
        )}
        {phone && (
          <a
            href={phone.href}
            className={`${buttonClass} bg-white text-choco shadow-[inset_0_0_0_1.5px_#ecd3c4] hover:shadow-[inset_0_0_0_1.5px_var(--color-choco)]`}
          >
            <Icon name="phone" size={16} strokeWidth={1.8} />
            Call us
          </a>
        )}
      </div>
    </section>
  );
}
