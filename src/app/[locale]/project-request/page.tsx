import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import TopNav from "@/components/layout/TopNav";
import ProjectRequests from "@/components/organisms/ProjectRequests";
import LoadingScreen from "@/components/layout/SleepingCatLoader";

export default function ProjectRequest() {
    return (
        <div id="top" className="relative w-full overflow-x-hidden">
            <TopNav />
            <main id="main-content" className="pt-8">
                <Suspense fallback={<LoadingScreen variant="fullscreen" />}>
                    <ProjectRequests />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
}