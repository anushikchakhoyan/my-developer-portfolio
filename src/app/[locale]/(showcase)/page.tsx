import { setRequestLocale } from "next-intl/server";

import { TopNav } from "@/components/layout/TopNav";
import { SidebarNav } from "@/components/layout/SidebarNav";
import Footer from "@/components/layout/Footer";

import { ShowcaseSection } from "@/components/primitives/Section";

import Hero from "@/components/organisms/showcase/Hero";
import About from "@/components/organisms/showcase/About";
import Career from "@/components/organisms/showcase/Career";
import { Testimonials } from "@/components/organisms/showcase/Testimonials";
import Tokens from "@/components/organisms/showcase/Tokens";
import { Skills } from "@/components/organisms/showcase/Skills";
import { Blog } from "@/components/organisms/showcase/Blog";
import Contact from "@/components/organisms/showcase/Contact";

const SHOWCASE_SECTIONS = [
  { id: "intro", variant: "hero" as const, component: <Hero /> },
  { id: "about-me", variant: "slide" as const, component: <About /> },
  { id: "career", variant: "slide" as const, component: <Career /> },
  { id: "testimonials", variant: "slide" as const, component: <Testimonials /> },
  { id: "demo", variant: "slide" as const, component: <Tokens /> },
  { id: "skills", variant: "slide" as const, component: <Skills /> },
  { id: "blog", variant: "slide" as const, component: <Blog /> },
  { id: "contact", variant: "slide" as const, component: <Contact /> },
];

export default async function ShowcasePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div id="top" className="relative w-full overflow-x-hidden">
      <TopNav />
      <SidebarNav />
      <main id="main-content">
        {SHOWCASE_SECTIONS.map(({ id, variant, component }) => (
          <ShowcaseSection key={id} id={id} variant={variant}>
            {component}
          </ShowcaseSection>
        ))}
      </main>
      <Footer />
    </div>
  );
}