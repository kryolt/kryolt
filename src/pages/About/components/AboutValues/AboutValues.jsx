import { motion, MotionConfig } from "framer-motion";
import {
    Target,
    Lightbulb,
    ShieldCheck,
} from "lucide-react";

import "./AboutValues.css";

const values = [
    {
        number: "01",
        icon: Target,
        title: "Clarity",
        description:
            "We believe every good solution starts with understanding the problem. We focus on clear communication and meaningful outcomes.",
    },
    {
        number: "02",
        icon: Lightbulb,
        title: "Practicality",
        description:
            "We build solutions around real business needs. Our approach prioritizes usefulness, simplicity and everyday impact.",
    },
    {
        number: "03",
        icon: ShieldCheck,
        title: "Reliability",
        description:
            "We value transparency, thoughtful execution and dependable work throughout every stage of a project.",
    },
];

export default function AboutValues() {
    return (
        <MotionConfig reducedMotion="user">
            <section
                className="about-values"
                aria-labelledby="about-values-heading"
            >
                <div className="about-values-container">
                    <motion.div
                        className="about-values-heading"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.55,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <span className="about-values-eyebrow">
                            WHAT GUIDES US
                        </span>

                        <h2 id="about-values-heading">
                            Principles behind
                            <br />
                            <span>every solution.</span>
                        </h2>

                        <p>
                            The values that shape how we think, work and create
                            solutions for businesses.
                        </p>
                    </motion.div>

                    <div className="about-values-grid">
                        {values.map((value, index) => {
                            const Icon = value.icon;

                            return (
                                <motion.div
                                    className="about-value-card"
                                    key={value.number}
                                    initial={{ opacity: 0, y: 22 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{
                                        duration: 0.48,
                                        delay: index * 0.1,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    <div className="about-value-top">
                                        <span>{value.number}</span>

                                        <div
                                            className="about-value-icon"
                                            aria-hidden="true"
                                        >
                                            <Icon size={22} strokeWidth={1.8} />
                                        </div>
                                    </div>

                                    <h3>{value.title}</h3>
                                    <p>{value.description}</p>

                                    <div
                                        className="about-value-line"
                                        aria-hidden="true"
                                    />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}