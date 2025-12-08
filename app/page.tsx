import fs from "node:fs";
import path from "node:path";

import { HeroSection } from "../components/HeroSection";
import {
  AboutSection,
  AdvantagesSection,
  ContactSection,
  ProductGroupsSection,
  TestimonialsSection,
} from "../components/Sections";

interface HomeContent {
  hero: {
    headline: string;
    tagline: string;
    subtext: string;
    ctaText: string;
    ctaHref: string;
  };
  about: {
    title: string;
    body: string;
    bullets: string[];
  };
  advantages: {
    icon: string;
    title: string;
    description: string;
  }[];
  brandsTitle: string;
  productsIntro: string;
  productGroups: {
    id: string;
    title: string;
    subtitle: string;
    image: string;
    items: {
      name: string;
      description: string;
      image: string;
    }[];
  }[];
  testimonials: {
    name: string;
    quote: string;
  }[];
  contact: {
    title: string;
    company: string;
    address: string;
    phone: string;
    email: string;
    locationNote: string;
    year: number;
  };
}

function loadHomeContent(): HomeContent {
  const filePath = path.join(process.cwd(), "content", "home.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as HomeContent;
}

export default function HomePage() {
  const content = loadHomeContent();

  return (
    <main className="min-h-screen bg-white">
      <HeroSection {...content.hero} />
      <AboutSection
        title={content.about.title}
        body={content.about.body}
        bullets={content.about.bullets}
      />
      <AdvantagesSection advantages={content.advantages} />
      <ProductGroupsSection
        title="Produk & Layanan"
        intro={content.productsIntro}
        groups={content.productGroups}
      />
      <TestimonialsSection testimonials={content.testimonials} />
      <ContactSection {...content.contact} />
    </main>
  );
}
