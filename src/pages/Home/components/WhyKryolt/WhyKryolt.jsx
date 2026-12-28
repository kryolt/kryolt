import { motion } from "framer-motion";
import {
    Target,
    Lightbulb,
    ShieldCheck,
    ArrowUpRight,
} from "lucide-react";

import "./WhyKryolt.css";

const values = [
    {
        number: "01",
        icon: Target,
        title: "Clarity First",
        description:
            "We begin by understanding your business, your challenges and what you actually need.",
    },
    {
        number: "02",
        icon: Lightbulb,
        title: "Practical Thinking",
        description:
            "We focus on useful solutions that simplify work instead of adding unnecessary complexity.",
    },
    {
        number: "03",
        icon: ShieldCheck,
        title: "Built with Care",
        description:
            "Every solution is approached with attention to detail, quality and long-term usability.",
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 22,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut",
        },
    },
};

export default function WhyKryolt() {
    return (
        <section
            className="home-why-kryolt"
            aria-labelledby="why-kryolt-heading"
        >
            <div className="why-kryolt-container">
                {/* SECTION HEADING */}
                <motion.div
                    className="why-kryolt-heading"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="why-heading-content">
                        <span className="why-kryolt-eyebrow">WHY KRYOLT</span>

                        <h2 id="why-kryolt-heading">
                            Technology should
                            <br />
                            <span>make things simpler.</span>
                        </h2>
                    </div>

                    <p>
                        Good technology is not about making things complicated. It
                        is about finding the right approach to solve real
                        problems.
                    </p>
                </motion.div>

                {/* VALUE CARDS */}
                <motion.div
                    className="why-kryolt-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {values.map((value) => {
                        const Icon = value.icon;

                        return (
                            <motion.article
                                className="why-kryolt-card"
                                key={value.number}
                                variants={cardVariants}
                            >
                                <div className="why-card-top">
                                    <div
                                        className="why-card-icon"
                                        aria-hidden="true"
                                    >
                                        <Icon size={22} strokeWidth={1.8} />
                                    </div>

                                    <span className="why-card-number">
                                        {value.number}
                                    </span>
                                </div>

                                <div className="why-card-content">
                                    <h3>{value.title}</h3>
                                    <p>{value.description}</p>
                                </div>

                                <div className="why-card-bottom">
                                    <span>KRYOLT APPROACH</span>
                                    <ArrowUpRight
                                        size={17}
                                        aria-hidden="true"
                                    />
                                </div>
                            </motion.article>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}