import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageSquareText } from "lucide-react";

import "./ProjectCTA.css";

export default function ProjectCTA() {
    return (
        <section
            className="project-cta-section"
            aria-labelledby="project-cta-heading"
        >
            <motion.div
                className="project-cta-container"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
            >
                <div className="project-cta-content">
                    <span className="project-cta-eyebrow">
                        LET&apos;S WORK TOGETHER
                    </span>

                    <h2 id="project-cta-heading">
                        Have a project
                        <br />
                        <span>in mind?</span>
                    </h2>

                    <p>
                        Tell us what you are looking to achieve. Let&apos;s
                        discuss how KRYOLT can help simplify your business with
                        the right data and technology solutions.
                    </p>

                    <Link to="/contact" className="project-cta-button">
                        <span>Discuss Your Project</span>
                        <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                </div>

                <aside
                    className="project-cta-side"
                    aria-label="Start a conversation"
                >
                    <div className="project-cta-icon" aria-hidden="true">
                        <MessageSquareText size={26} strokeWidth={1.7} />
                    </div>

                    <span className="project-cta-side-label">
                        START A CONVERSATION
                    </span>

                    <h3>
                        Every great solution
                        <br />
                        starts with a conversation.
                    </h3>

                    <div className="project-cta-bottom">
                        <span>KRYOLT</span>
                        <span>DATA &amp; TECHNOLOGY SOLUTIONS</span>
                    </div>
                </aside>
            </motion.div>
        </section>
    );
}