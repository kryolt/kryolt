import React from "react";
import { MotionConfig } from "framer-motion";

import CareersHero from "./components/CareersHero";
import CareersSections from "./components/CareersSections";

import "./Careers.css";

const Careers = () => {
    return (
        <MotionConfig reducedMotion="user">
            <main className="careers-page">
                {/* HERO SECTION */}
                <CareersHero />

                {/* ALL OTHER CAREERS SECTIONS */}
                <CareersSections />
            </main>
        </MotionConfig>
    );
};

export default Careers;