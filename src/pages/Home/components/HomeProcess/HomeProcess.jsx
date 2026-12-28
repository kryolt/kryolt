import { motion } from "framer-motion";
import {
    Search,
    ClipboardList,
    Code2,
    CheckCircle2,
    ArrowUpRight,
} from "lucide-react";

import "./HomeProcess.css";

const steps = [
    {
        number: "01",
        icon: Search,
        title: "Understand",
        description:
            "We start by understanding your business, goals and the challenges you want to solve.",
    },
    {
        number: "02",
        icon: ClipboardList,
        title: "Plan",
        description:
            "We define the right approach, scope and workflow before starting the work.",
    },
    {
        number: "03",
        icon: Code2,
        title: "Build",
        description:
            "We develop a practical solution with attention to quality, usability and detail.",
    },
    {
        number: "04",
        icon: CheckCircle2,
        title: "Deliver",
        description:
            "We deliver the completed solution and help you understand how to use it.",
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

export default function HomeProcess() {
    return (
        <section
            className="home-process"
            aria-labelledby="home-process-heading"
        >
            <div className="home-process-container">
                {/* SECTION HEADING */}
                <motion.div
                    className="home-process-heading"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="home-process-heading-content">
                        <span className="home-process-eyebrow">HOW WE WORK</span>

                        <h2 id="home-process-heading">
                            From idea to <span>execution.</span>
                        </h2>
                    </div>

                    <p>
                        A clear and straightforward process to turn your
                        business challenges into practical solutions.
                    </p>
                </motion.div>

                {/* PROCESS STEPS */}
                <motion.div
                    className="home-process-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <motion.article
                                className="home-process-card"
                                key={step.number}
                                variants={cardVariants}
                            >
                                <div className="home-process-card-top">
                                    <span className="home-process-number">
                                        STEP {step.number}
                                    </span>

                                    <div
                                        className="home-process-icon"
                                        aria-hidden="true"
                                    >
                                        <Icon size={22} strokeWidth={1.8} />
                                    </div>
                                </div>

                                <div className="home-process-card-content">
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </div>

                                <div className="home-process-card-bottom">
                                    <span>KRYOLT WORKFLOW</span>

                                    {index !== steps.length - 1 && (
                                        <ArrowUpRight
                                            size={17}
                                            aria-hidden="true"
                                        />
                                    )}
                                </div>
                            </motion.article>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}