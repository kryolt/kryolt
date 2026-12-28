import Hero from "./components/Hero/Hero";
import DataMotion from "./components/DataMotion/DataMotion";
import ServicesOverview from "./components/ServicesOverview/ServicesOverview";
import TestimonialsPreview from "./components/HomeTestimonials/TestimonialsPreview";
import WhyKryolt from "./components/WhyKryolt/WhyKryolt";
import HomeProcess from "./components/HomeProcess/HomeProcess";
import HomeTrust from "./components/HomeTrust/HomeTrust";
import HomeCTA from "./components/HomeCTA/HomeCTA";

import "./Home.css";

export default function Home() {
    return (
        <main className="home-page">

            <Hero />

            <DataMotion />

            <ServicesOverview />

            <TestimonialsPreview />

            <WhyKryolt />

            <HomeProcess />

            <HomeTrust />

            <HomeCTA />

        </main>
    );
}