import { Icon } from "@/components/shared/icon";
import { Container } from "@/components/store/shared/container";
import type { StoreContact } from "@/types/store-settings";
import { AnnouncementCarousel } from "./announcement-carousel";

type AnnouncementBarProps = {
  contact: StoreContact;
  messages: string[];
  trust: string;
};

export function AnnouncementBar({ contact, messages, trust }: AnnouncementBarProps) {
  return (
    <div className="bg-choco text-[12.5px] text-store-ann-text max-[900px]:hidden">
      <Container className="flex h-[38px] items-center gap-4">
        {contact.phone && (
          <span className="flex items-center gap-2.5 whitespace-nowrap">
            <Icon name="phone" size={14} strokeWidth={1.8} />
            Hotline
            <a
              href={contact.phone.href}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-store-ann-hover"
            >
              {contact.phone.display}
            </a>
            {contact.hours && (
              <>
                <i aria-hidden="true" className="h-3.5 w-px bg-white/20" />
                {contact.hours}
              </>
            )}
          </span>
        )}
        <AnnouncementCarousel messages={messages} />
        {trust && (
          <span className="flex items-center gap-2.5 whitespace-nowrap">
            <Icon name="shield" size={14} strokeWidth={1.8} />
            {trust}
          </span>
        )}
      </Container>
    </div>
  );
}
