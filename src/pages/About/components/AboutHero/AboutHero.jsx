import { motion, MotionConfig } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

import "./AboutHero.css";

export default function AboutHero() {
    return (
        <MotionConfig reducedMotion="user">
            <section
                className="about-hero"
                aria-labelledby="about-hero-heading"
            >
                <div className="about-hero-grid" aria-hidden="true" />
                <div className="about-hero-orb" aria-hidden="true" />

                <div className="about-hero-container">
                    <motion.div
                        className="about-hero-content"
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.6,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="about-eyebrow">
                            <span
                                className="about-eyebrow-dot"
                                aria-hidden="true"
                            />
                            ABOUT KRYOLT
                        </span>

                        <h1 id="about-hero-heading">
                            Technology with
                            <br />
                            <span>a clear purpose.</span>
                        </h1>

                        <p>
                            We help businesses turn ideas, data and everyday
                            challenges into practical digital solutions. Our
                            focus is simple — create technology that makes work
                            better.
                        </p>

                        <a href="#our-story" className="about-hero-btn">
                            <span>Discover Our Story</span>
                            <ArrowDownRight size={18} aria-hidden="true" />
                        </a>
                    </motion.div>

                    <motion.div
                        className="about-hero-visual"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.68,
                            delay: 0.14,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="about-visual-card">
                            <div className="about-visual-top">
                                <span
                                    className="about-visual-dot"
                                    aria-hidden="true"
                                />
                                <span>OUR PHILOSOPHY</span>
                            </div>

                            <div className="about-visual-main">
                                <span className="about-visual-number">01</span>

                                <h2>
                                    Simple thinking.
                                    <br />
                                    <span>Meaningful solutions.</span>
                                </h2>

                                <p>
                                    Less complexity. More clarity. Better
                                    outcomes.
                                </p>

                                <div
                                    className="about-visual-pillars"
                                    aria-hidden="true"
                                >
                                    <span>Clarity</span>
                                    <span>Structure</span>
                                    <span>Impact</span>
                                </div>
                            </div>

                            <div className="about-visual-bottom">
                                <span>KRYOLT / DIGITAL SOLUTIONS</span>
                                <span>EST. 2026</span>
                            </div>
                        </div>

                        <div
                            className="about-visual-decoration"
                            aria-hidden="true"
                        />
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}