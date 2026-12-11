import { getTranslations, setRequestLocale } from "next-intl/server";

import { TopNav } from "@/components/layout/TopNav";
import { SidebarNav } from "@/components/layout/SidebarNav";
import { Footer } from "@/components/layout/Footer";

import { Testimonials } from "@/components/organisms/showcase/Testimonials";
import About from "@/components/organisms/showcase/About";
import Career from "@/components/organisms/showcase/Career";
import { Skills } from "@/components/organisms/showcase/Skills";
import { Blog } from "@/components/organisms/showcase/Blog";
import Contact from "@/components/organisms/showcase/Contact";
import Tokens from "@/components/organisms/showcase/Tokens";
import Hero from "@/components/organisms/showcase/Hero";

export default async function ShowcasePage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    const t = await getTranslations("showcase");

    return (
        <div id="top" className="relative w-full overflow-x-hidden">
            <TopNav />
            <SidebarNav />
            <main id="main-content">
                {/* Slide 1: Hero Section */}
                <section
                    id="intro"
                    className="min-h-screen w-full flex flex-col justify-center items-center text-center px-6 pt-24 pb-16"
                >
                    <Hero />
                </section>

                {/* Slide 2: About Me */}
                <section
                    id="about-me"
                    className="min-h-screen w-full flex flex-col justify-center items-center px-6 py-20"
                >
                    <About />
                </section>

                {/* Slide 3: Career Timeline */}
                <section
                    id="career"
                    className="min-h-screen w-full flex flex-col justify-center items-center px-6 py-20"
                >
                    <Career />
                </section>

                {/* Slide 4: Testimonials */}
                <section
                    id="testimonials"
                    className="min-h-screen w-full flex flex-col justify-center items-center px-6 py-20"
                >
                    <Testimonials />
                </section>

                {/* Slide 5: Design Tokens & Engine */}
                <section
                    id="demo"
                    className="min-h-screen w-full flex flex-col justify-center items-center px-6 py-20"
                >
                    <Tokens />
                </section>

                {/* Slide 6: Skills & Stack */}
                <section
                    id="skills"
                    className="min-h-screen w-full flex flex-col justify-center items-center px-6 py-20"
                >
                    <Skills />
                </section>

                {/* Slide 7: Blog */}
                <section
                    id="blog"
                    className="min-h-screen w-full flex flex-col justify-center items-center px-6 py-20"
                >
                    <Blog />
                </section>

                {/* Slide 8: Contact */}
                <section
                    id="contact"
                    className="min-h-screen w-full flex flex-col justify-center items-center px-6 py-20"
                >
                    <Contact />
                </section>
            </main>
            <Footer />
        </div>
    );
}