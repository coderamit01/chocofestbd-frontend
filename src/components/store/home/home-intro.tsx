import { HomeSection } from "@/components/store/home/home-section";
import { SEO_HOME } from "@/config/seo";

export function HomeIntro() {
  return (
    <HomeSection className="text-center">
      <h1 className="m-0 font-heading text-[30px] leading-[1.2] font-bold tracking-[-0.01em] text-ink max-[900px]:text-[22px]">
        {SEO_HOME.heading}
      </h1>
      <p className="mx-auto mt-2 mb-0 max-w-[640px] font-sans text-[15px] leading-[1.6] text-ink-2 max-[900px]:text-[13.5px]">
        {SEO_HOME.intro}
      </p>
    </HomeSection>
  );
}
