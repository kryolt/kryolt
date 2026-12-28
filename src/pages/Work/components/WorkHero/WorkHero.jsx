import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import "./WorkHero.css";

const approachItems = [
    { number: "01", title: "Think Clearly.", tag: "AUDIT & SCOPE" },
    { number: "02", title: "Build Thoughtfully.", tag: "MODELS & UI" },
    { number: "03", title: "Create Impact.", tag: "DECISIONS" },
];

const heroContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.05,
        },
    },
};

const heroItem = {
    hidden: { opacity: 0, y: 18 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
};

export default function WorkHero() {
    return (
        <MotionConfig reducedMotion="user">
            <section className="work-hero" aria-labelledby="work-hero-heading">
                <div className="work-hero-grid-bg" aria-hidden="true" />
                <div className="work-hero-orb" aria-hidden="true" />

                <div className="work-hero-container">
                    {/* LEFT CONTENT */}
                    <motion.div
                        className="work-hero-content"
                        variants={heroContainer}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.span
                            className="work-hero-eyebrow"
                            variants={heroItem}
                        >
                            <span
                                className="work-hero-dot"
                                aria-hidden="true"
                            />
                            WHAT WE CREATE
                        </motion.span>

                        <motion.h1
                            id="work-hero-heading"
                            variants={heroItem}
                        >
                            Ideas into
                            <br />
                            <span>meaningful work.</span>
                        </motion.h1>

                        <motion.p variants={heroItem}>
                            Explore practical digital solutions, interactive
                            dashboards and thoughtfully built projects designed
                            to solve real business challenges.
                        </motion.p>

                        <motion.div
                            className="work-hero-actions"
                            variants={heroItem}
                        >
                            <a
                                href="#service-categories"
                                className="work-hero-btn-primary"
                            >
                                <span>Explore our projects</span>
                                <ArrowDownRight
                                    size={18}
                                    aria-hidden="true"
                                />
                            </a>

                            <Link
                                to="/contact"
                                className="work-hero-btn-secondary"
                            >
                                <span>Start a project</span>
                                <ArrowUpRight size={16} aria-hidden="true" />
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* RIGHT VISUAL */}
                    <motion.aside
                        className="work-hero-visual"
                        aria-label="Our approach"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.65,
                            delay: 0.16,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="work-visual-card">
                            <div
                                className="work-visual-glow"
                                aria-hidden="true"
                            />

                            <div className="work-visual-header">
                                <span className="work-visual-label">
                                    OUR APPROACH
                                </span>
                                <span className="work-visual-pill">
                                    3 Stages
                                </span>
                            </div>

                            <div className="work-visual-content">
                                {approachItems.map((item, idx) => (
                                    <motion.div
                                        key={item.number}
                                        className="work-visual-item"
                                        initial={{ opacity: 0, x: 14 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            duration: 0.45,
                                            delay: 0.25 + idx * 0.09,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                    >
                                        <span className="work-item-num">
                                            {item.number}
                                        </span>
                                        <div className="work-item-text">
                                            <h3>{item.title}</h3>
                                            <small>{item.tag}</small>
                                        </div>
                                        <span
                                            className="work-visual-indicator"
                                            aria-hidden="true"
                                        />
                                    </motion.div>
                                ))}
                            </div>

                            <div className="work-visual-footer">
                                <span>KRYOLT</span>
                                <span>DATA · TECHNOLOGY · SOLUTIONS</span>
                            </div>
                        </div>
                    </motion.aside>
                </div>
            </section>
        </MotionConfig>
    );
}