import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import "./ProjectCTA.css";

export default function ProjectCTA() {
    return (
        <MotionConfig reducedMotion="user">
            <section
                className="work-project-cta"
                aria-labelledby="work-project-cta-heading"
            >
                <div className="work-project-cta-container">
                    <motion.div
                        className="work-project-cta-content"
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.55,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="work-project-cta-eyebrow">
                            HAVE A PROJECT IN MIND?
                        </span>

                        <h2 id="work-project-cta-heading">
                            Let&apos;s create something
                            <span> meaningful.</span>
                        </h2>

                        <p>
                            Have a business challenge or an idea? Let&apos;s
                            discuss how KRYOLT can help turn it into a practical
                            solution.
                        </p>

                        <Link to="/contact" className="work-project-cta-btn">
                            <span>START A CONVERSATION</span>
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}