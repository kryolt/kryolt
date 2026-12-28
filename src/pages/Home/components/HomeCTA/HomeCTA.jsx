import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, MoveRight } from "lucide-react";

import "./HomeCTA.css";

export default function HomeCTA() {
    return (
        <section className="home-cta" aria-labelledby="home-cta-heading">
            <div className="home-cta-container">
                <motion.div
                    className="home-cta-card"
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                >
                    {/* BACKGROUND EFFECTS */}
                    <div className="home-cta-glow" aria-hidden="true" />
                    <div className="home-cta-grid-pattern" aria-hidden="true" />

                    {/* MAIN CONTENT */}
                    <div className="home-cta-content">
                        <span className="home-cta-label">
                            LET&apos;S WORK TOGETHER
                        </span>

                        <h2 id="home-cta-heading">
                            Have a challenge?
                            <br />
                            <span>Let&apos;s solve it.</span>
                        </h2>

                        <p>
                            From data and automation to digital solutions,
                            let&apos;s find the right way to move your business
                            forward.
                        </p>

                        <div className="home-cta-actions">
                            <Link to="/contact" className="home-cta-button">
                                <span>Start Your Project</span>
                                <ArrowUpRight size={18} aria-hidden="true" />
                            </Link>

                            <Link to="/services" className="home-cta-secondary">
                                <span>Explore Services</span>
                                <MoveRight size={17} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    {/* BOTTOM FOOTER */}
                    <div className="home-cta-bottom">
                        <span>THINK CLEAR. BUILD BETTER.</span>
                        <span>KRYOLT</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}