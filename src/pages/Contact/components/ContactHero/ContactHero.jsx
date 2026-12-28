import { motion, MotionConfig } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

import "./ContactHero.css";

const metrics = [
    { label: "Clarity", value: 88 },
    { label: "Automation", value: 92 },
    { label: "Reliability", value: 96 },
];

export default function ContactHero() {
    return (
        <MotionConfig reducedMotion="user">
            <section
                className="contact-hero"
                aria-labelledby="contact-hero-heading"
            >
                <div className="contact-hero-container">
                    <motion.div
                        className="contact-hero-content"
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.6,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="contact-eyebrow">
                            <span
                                className="contact-eyebrow-dot"
                                aria-hidden="true"
                            />
                            <span>GET IN TOUCH</span>
                        </span>

                        <h1 id="contact-hero-heading">
                            Let&apos;s build
                            <br />
                            <span>something better.</span>
                        </h1>

                        <p>
                            Have a project in mind or looking for a smarter way
                            to manage your business data? We&apos;d love to hear
                            what you&apos;re working on.
                        </p>

                        <a href="#contact-form" className="contact-hero-link">
                            <span>Tell us about your project</span>
                            <ArrowDownRight size={18} aria-hidden="true" />
                        </a>
                    </motion.div>

                    <motion.div
                        className="contact-hero-side contact-chart-card"
                        initial={{ opacity: 0, x: 22 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            duration: 0.68,
                            delay: 0.14,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="contact-chart-header">
                            <div>
                                <span className="contact-side-label">
                                    PROJECT IMPACT
                                </span>
                                <h3>How teams scale with KRYOLT</h3>
                            </div>
                            <span className="contact-chart-tag">
                                LIVE METRICS
                            </span>
                        </div>

                        <div
                            className="contact-bars"
                            role="img"
                            aria-label="Bar chart showing Clarity 88%, Automation 92%, and Reliability 96%"
                        >
                            {metrics.map((item) => (
                                <div
                                    className="contact-bar-row"
                                    key={item.label}
                                >
                                    <div className="contact-bar-meta">
                                        <span>{item.label}</span>
                                        <strong>{item.value}%</strong>
                                    </div>
                                    <div className="contact-bar-track">
                                        <div
                                            className="contact-bar-fill"
                                            style={{ width: `${item.value}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="contact-side-footer">
                            <span>LISTEN</span>
                            <span>UNDERSTAND</span>
                            <span>CREATE</span>
                        </div>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}