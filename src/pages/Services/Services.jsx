import ServicesHero from "./components/ServicesHero/ServicesHero";
import ServiceList from "./components/ServiceList/ServiceList";
import WorkingProcess from "./components/WorkingProcess/WorkingProcess";
import ServicesFAQ from "./components/ServicesFAQ/ServicesFAQ";
import ProjectCTA from "./components/ProjectCTA/ProjectCTA";

import "./Services.css";

export default function Services() {
    return (
        <main className="services-page">
            {/* HERO - KEEP AS IT IS */}
            <ServicesHero />

            {/* SERVICES */}
            <ServiceList />

            {/* HOW WE WORK */}
            <WorkingProcess />

            {/* FREQUENTLY ASKED QUESTIONS */}
            <ServicesFAQ />

            {/* PROJECT CTA */}
            <ProjectCTA />
        </main>
    );
}