import React from "react";
import { motion, MotionConfig } from "framer-motion";
import {
    ArrowRight,
    ArrowDown,
    BriefcaseBusiness,
    Sparkles,
} from "lucide-react";

import "./CareersHero.css";

const CareersHero = () => {
    const scrollToApplication = () => {
        document.getElementById("careers-application")?.scrollIntoView({
            behavior: "smooth",
        });
    };

    const scrollToOpportunities = () => {
        document.getElementById("careers-opportunities")?.scrollIntoView({
            behavior: "smooth",
        });
    };

    return (
        <MotionConfig reducedMotion="user">
            <section
                className="careers-hero"
                aria-labelledby="careers-hero-heading"
            >
                <div className="careers-hero-background" aria-hidden="true">
                    <div className="careers-hero-orb careers-orb-one" />
                    <div className="careers-hero-orb careers-orb-two" />
                    <div className="careers-hero-grid" />
                </div>

                <div className="careers-hero-container">
                    <motion.div
                        className="careers-hero-content"
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.62,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="careers-hero-badge">
                            <Sparkles size={15} aria-hidden="true" />
                            <span>CAREER OPPORTUNITIES AT KRYOLT</span>
                        </div>

                        <h1 id="careers-hero-heading">
                            Grow Your Skills.
                            <br />
                            <span>Build What Matters.</span>
                        </h1>

                        <p>
                            Be part of a growing technology and digital solutions
                            company. Explore opportunities to learn, contribute
                            and work on meaningful projects with KRYOLT.
                        </p>

                        <div className="careers-hero-buttons">
                            <button
                                type="button"
                                className="careers-hero-primary"
                                onClick={scrollToApplication}
                            >
                                <span>Submit Your Profile</span>
                                <ArrowRight size={17} aria-hidden="true" />
                            </button>

                            <button
                                type="button"
                                className="careers-hero-secondary"
                                onClick={scrollToOpportunities}
                            >
                                <span>Explore Opportunities</span>
                                <ArrowDown size={16} aria-hidden="true" />
                            </button>
                        </div>

                        <div className="careers-hero-bottom-note">
                            <BriefcaseBusiness
                                size={16}
                                aria-hidden="true"
                            />
                            <span>
                                Open to students, freshers and skilled
                                individuals
                            </span>
                        </div>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
};

export default CareersHero;