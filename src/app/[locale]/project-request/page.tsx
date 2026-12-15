import Footer from "@/components/layout/Footer";
import TopNav from "@/components/layout/TopNav";
import Hero from "@/components/organisms/projects/Hero";
import Advantages from "@/components/organisms/projects/Advantages";
import Feedbacks from "@/components/organisms/projects/Feedbacks";
import Faq from "@/components/organisms/projects/FAQ";
import Content from "@/components/organisms/projects/Content";
import ResponsiveDeviceShowcase from "@/components/organisms/projects/ResponsiveDeviceShowcase";
import HowToOrder from "@/components/organisms/projects/HowToOrder";
import WhoWeAre from "@/components/organisms/projects/WhoWeAre";

export default function ProjectRequest() {
    return (
        <div id="top" className="relative w-full overflow-x-hidden">
            <TopNav />
            <main id="main-content" className="pt-8">
                <Hero />
                <WhoWeAre />
                <ResponsiveDeviceShowcase />
                <Advantages />
                <HowToOrder />
                <Feedbacks />
                <Content />
                <Faq />
            </main>
            <Footer />
        </div>
    );
}