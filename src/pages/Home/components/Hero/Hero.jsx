import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    BarChart3,
    CheckCircle2,
    Layers,
    Sparkles,
} from "lucide-react";

import "./Hero.css";

const highlights = [
    "Data Analytics & Power BI",
    "Excel & MIS Automation",
    "Clean, Reliable Reporting",
];

const metrics = [
    { label: "Manual Reporting Time", value: "-65%" },
    { label: "Data Accuracy", value: "99.4%" },
    { label: "Turnaround", value: "Fast" },
];

export default function Hero() {
    return (
        <section className="home-hero" aria-labelledby="hero-heading">
            <div className="home-hero-bg-grid" aria-hidden="true" />
            <div className="home-hero-glow" aria-hidden="true" />

            <div className="home-hero-container">
                {/* LEFT COLUMN */}
                <motion.div
                    className="home-hero-content"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                >
                    <div className="home-hero-eyebrow">
                        <Sparkles size={13} aria-hidden="true" />
                        <span>KRYOLT DIGITAL &amp; DATA</span>
                    </div>

                    <h1 id="hero-heading">
                        Turn raw data into
                        <br />
                        <span>clear decisions.</span>
                    </h1>

                    <p className="home-hero-subtitle">
                        Practical analytics, automated reporting, and clean
                        workflows built for businesses that want speed without
                        complexity.
                    </p>

                    <div className="home-hero-actions">
                        <Link to="/contact" className="hero-btn-primary">
                            <span>Start Your Project</span>
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </Link>

                        <Link to="/work" className="hero-btn-secondary">
                            <span>Explore Our Work</span>
                        </Link>
                    </div>

                    <ul className="home-hero-pills">
                        {highlights.map((item) => (
                            <li key={item}>
                                <CheckCircle2 size={15} aria-hidden="true" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* RIGHT COLUMN: LIVE PREVIEW CARD */}
                <motion.div
                    className="home-hero-visual"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
                >
                    <div className="hero-preview-card">
                        <div className="hero-preview-top">
                            <div className="hero-preview-title">
                                <span className="hero-preview-badge">
                                    <BarChart3 size={15} aria-hidden="true" />
                                </span>
                                <div>
                                    <strong>Executive BI Snapshot</strong>
                                    <small>Automated MIS &amp; KPI Sync</small>
                                </div>
                            </div>
                            <span className="hero-status-pill">Live Sync</span>
                        </div>

                        <div className="hero-bars" aria-hidden="true">
                            <span style={{ height: "42%" }} />
                            <span style={{ height: "64%" }} />
                            <span style={{ height: "55%" }} />
                            <span style={{ height: "82%" }} />
                            <span style={{ height: "74%" }} />
                            <span className="is-active" style={{ height: "96%" }} />
                        </div>

                        <div className="hero-metrics-grid">
                            {metrics.map((metric) => (
                                <div className="hero-metric-box" key={metric.label}>
                                    <strong>{metric.value}</strong>
                                    <span>{metric.label}</span>
                                </div>
                            ))}
                        </div>

                        <div className="hero-preview-footer">
                            <Layers size={15} aria-hidden="true" />
                            <span>Excel, SQL, CSV &amp; Power BI ready</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}