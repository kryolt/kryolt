import WorkHero from "./components/WorkHero/WorkHero";
import ServiceCategories from "./components/ServiceCategories/ServiceCategories";
import ProjectCTA from "./components/ProjectCTA/ProjectCTA";

import "./Work.css";

export default function Work() {
    return (
        <main className="work-page">
            {/* WORK HERO */}
            <WorkHero />

            {/* PROJECT CATEGORIES */}
            <ServiceCategories />

            {/* PROJECT CTA */}
            <ProjectCTA />
        </main>
    );
}