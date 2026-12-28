import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";

import "./AboutFounder.css";

export default function AboutFounder() {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <MotionConfig reducedMotion="user">
            <section
                className="about-founder-section"
                aria-labelledby="about-founder-heading"
            >
                <div className="about-founder-container">
                    <motion.div
                        className="founder-visual"
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.58,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="founder-image-placeholder">
                            {!imageFailed ? (
                                <img
                                    src="/images/founder.jpg"
                                    alt="Ramawtar - Founder of KRYOLT"
                                    onError={() => setImageFailed(true)}
                                />
                            ) : (
                                <div
                                    className="founder-monogram-fallback"
                                    aria-hidden="true"
                                >
                                    <span>K</span>
                                    <small>KRYOLT</small>
                                </div>
                            )}
                        </div>

                        <div className="founder-image-caption">
                            <span
                                className="founder-caption-dot"
                                aria-hidden="true"
                            />
                            <span>FOUNDER OF KRYOLT</span>
                        </div>
                    </motion.div>

                    <motion.div
                        className="founder-content"
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.6,
                            delay: 0.08,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="founder-eyebrow">
                            MEET OUR FOUNDER
                        </span>

                        <h2 id="about-founder-heading">
                            Building with purpose.
                            <span> Growing with ideas.</span>
                        </h2>

                        <div className="founder-identity-card">
                            <h3>Ramawtar</h3>
                            <p className="founder-designation">
                                Founder &amp; Data Analyst
                            </p>
                        </div>

                        <p className="founder-description">
                            I started KRYOLT with a simple belief: technology
                            should make business easier, not more complicated.
                        </p>

                        <p className="founder-description">
                            My focus is on data analytics and practical
                            technology solutions that help businesses move
                            forward.
                        </p>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}