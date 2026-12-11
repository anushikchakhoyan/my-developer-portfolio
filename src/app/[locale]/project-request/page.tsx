import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import TopNav from "@/components/layout/TopNav";
import LoadingScreen from "@/components/layout/Loader";
import Hero from "@/components/organisms/projects/Hero";
import Advantages from "@/components/organisms/projects/Advantages";
import Feedbacks from "@/components/organisms/projects/Feedbacks";
import Faq from "@/components/organisms/projects/FAQ";
import { Content } from "@/components/organisms/projects/Content";

export default function ProjectRequest() {
    return (
        <div id="top" className="relative w-full overflow-x-hidden">
            <TopNav />
            <main id="main-content" className="pt-8">
                <Suspense fallback={<LoadingScreen />}>
                    <Hero />
                    <Advantages />
                    <Feedbacks />
                    <Content />
                    <Faq />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
}