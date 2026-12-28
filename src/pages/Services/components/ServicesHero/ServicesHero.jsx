import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    ArrowDownRight,
    ArrowUpRight,
    BarChart3,
    Database,
    FileSpreadsheet,
    Workflow,
} from "lucide-react";
import "./ServicesHero.css";

const pillars = [
    {
        icon: BarChart3,
        title: "Data Analytics & BI",
        meta: "Power BI & KPI dashboards",
    },
    {
        icon: FileSpreadsheet,
        title: "Excel & MIS Reporting",
        meta: "Automated sheets & summaries",
    },
    {
        icon: Database,
        title: "Data Cleaning & Prep",
        meta: "Deduplicated, reliable records",
    },
    {
        icon: Workflow,
        title: "Workflow Automation",
        meta: "Repeatable reporting pipelines",
    },
];

export default function ServicesHero() {
    return (
        <section className="services-hero" aria-labelledby="services-hero-heading">
            <div className="services-hero-bg-grid" aria-hidden="true" />
            <div className="services-hero-glow" aria-hidden="true" />

            <div className="services-hero-container">
                {/* LEFT COLUMN */}
                <motion.div
                    className="services-hero-content"
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <span className="services-eyebrow">
                        <span className="services-eyebrow-dot" aria-hidden="true" />
                        SERVICES &amp; CAPABILITIES
                    </span>

                    <h1 id="services-hero-heading">
                        Solutions built
                        <br />
                        <span> around your data.</span>
                    </h1>

                    <p>
                        We help businesses organize messy spreadsheets, automate
                        recurring MIS reports, and turn everyday operational data
                        into clear executive decisions.
                    </p>

                    <div className="services-hero-actions">
                        <a href="#service-list" className="services-btn-primary">
                            <span>Explore services</span>
                            <ArrowDownRight size={18} aria-hidden="true" />
                        </a>


                        <Link to="/contact" className="services-btn-secondary">
                            <span>Contact Us</span>
                            <ArrowUpRight size={16} aria-hidden="true" />
                        </Link>
                    </div>
                </motion.div>

                {/* RIGHT COLUMN */}
                <motion.aside
                    className="services-hero-side"
                    aria-label="Core service capabilities"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
                >
                    <div className="services-side-top">
                        <div>
                            <span className="services-side-label">OUR EXPERTISE</span>
                            <h3>From raw data to clear direction.</h3>
                        </div>
                        <span className="services-side-pill">4 Core Tracks</span>
                    </div>

                    <ul className="services-pillar-list">
                        {pillars.map(({ icon: Icon, title, meta }) => (
                            <li key={title} className="services-pillar-item">
                                <span className="services-pillar-icon" aria-hidden="true">
                                    <Icon size={17} />
                                </span>
                                <div>
                                    <strong>{title}</strong>
                                    <small>{meta}</small>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="services-side-footer">
                        <span>DATA</span>
                        <span>AUTOMATION</span>
                        <span>GROWTH</span>
                    </div>
                </motion.aside>
            </div>
        </section>
    );
}