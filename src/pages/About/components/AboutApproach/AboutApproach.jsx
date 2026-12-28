import { motion, MotionConfig } from "framer-motion";
import {
    Search,
    ClipboardList,
    Code2,
    CheckCircle2,
} from "lucide-react";

import "./AboutApproach.css";

const steps = [
    {
        number: "01",
        icon: Search,
        title: "Understand",
        description:
            "We start by understanding your business, goals, challenges and project requirements.",
    },
    {
        number: "02",
        icon: ClipboardList,
        title: "Plan",
        description:
            "We identify the right approach, define the scope and create a clear project direction.",
    },
    {
        number: "03",
        icon: Code2,
        title: "Build",
        description:
            "We develop practical solutions with attention to quality, usability and business needs.",
    },
    {
        number: "04",
        icon: CheckCircle2,
        title: "Deliver",
        description:
            "We review the final work, make necessary refinements and deliver the completed solution.",
    },
];

export default function AboutApproach() {
    return (
        <MotionConfig reducedMotion="user">
            <section
                className="about-approach"
                aria-labelledby="about-approach-heading"
            >
                <div className="about-approach-container">
                    <motion.div
                        className="about-approach-heading"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.55,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="about-approach-eyebrow">
                            HOW WE WORK
                        </span>

                        <h2 id="about-approach-heading">
                            A thoughtful process.
                            <br />
                            <span>Better outcomes.</span>
                        </h2>

                        <p>
                            Every project follows a clear process designed to
                            keep things focused, transparent and effective.
                        </p>
                    </motion.div>

                    <div className="about-approach-grid">
                        {steps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <motion.div
                                    className="about-approach-card"
                                    key={step.number}
                                    initial={{ opacity: 0, y: 22 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{
                                        duration: 0.48,
                                        delay: index * 0.1,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    <div className="approach-card-top">
                                        <span>{step.number}</span>

                                        <div
                                            className="approach-icon"
                                            aria-hidden="true"
                                        >
                                            <Icon size={21} strokeWidth={1.8} />
                                        </div>
                                    </div>

                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>

                                    {index !== steps.length - 1 && (
                                        <div
                                            className="approach-connector"
                                            aria-hidden="true"
                                        />
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>

                    <motion.div
                        className="about-approach-note"
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.55 }}
                    >
                        <span
                            className="approach-note-dot"
                            aria-hidden="true"
                        />
                        <p>
                            Clear communication and collaboration at every step.
                        </p>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}