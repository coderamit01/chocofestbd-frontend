import { Icon } from "@/components/shared/icon";

export function TopbarViewSite() {
  return (
    <a
      href="/"
      target="_blank"
      rel="noopener"
      aria-label="View site (opens in a new tab)"
      title="View site"
      className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-[#fff1e8] px-4 text-sm leading-none font-semibold whitespace-nowrap text-brand-text transition-colors outline-none hover:bg-brand hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand/35 dark:bg-brand-50 max-[900px]:size-[42px] max-[900px]:justify-center max-[900px]:px-0 max-[900px]:[&>svg]:size-[17px]"
    >
      <Icon name="site" size={20} strokeWidth={1.8} />
      <span className="max-[900px]:hidden">View site</span>
      <Icon name="external" size={14} strokeWidth={1.8} className="opacity-70 max-[900px]:hidden" />
    </a>
  );
}
