import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { CategoriesSection } from "@/components/home/categories-section";
import { HitsCarousel } from "@/components/home/hits-carousel";
import { BuilderTeaser } from "@/components/home/builder-teaser";
import { AdvantagesSection } from "@/components/home/advantages-section";
import { ReviewsSection } from "@/components/home/reviews-section";
import { BrandsMarquee } from "@/components/home/brands-marquee";
import { ServiceSection } from "@/components/home/service-section";
import { ContactCta } from "@/components/home/contact-cta";
import { getHitProducts } from "@/data/products";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `${siteConfig.legalName} — игровые компьютеры TITAN и комплектующие`,
  description: siteConfig.description,
  alternates: { canonical: absoluteUrl("/") },
};

export default function HomePage() {
  const hits = getHitProducts().slice(0, 8);

  return (
    <>
      <Hero />
      <CategoriesSection />
      <HitsCarousel products={hits} />
      <BuilderTeaser />
      <AdvantagesSection />
      <ReviewsSection />
      <BrandsMarquee />
      <ServiceSection />
      <ContactCta />
    </>
  );
}
