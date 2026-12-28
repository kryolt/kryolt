import { motion } from "framer-motion";
import {
    MessageCircle,
    ClipboardList,
    Code2,
    CheckCircle2,
    ArrowUpRight,
} from "lucide-react";

import "./WorkingProcess.css";

const steps = [
    {
        number: "01",
        title: "Understand",
        description:
            "We start by understanding your business, challenges, requirements and project goals.",
        icon: MessageCircle,
        label: "DISCOVER",
    },
    {
        number: "02",
        title: "Plan",
        description:
            "We define the right approach, outline the scope and plan a practical solution.",
        icon: ClipboardList,
        label: "STRATEGY",
    },
    {
        number: "03",
        title: "Build",
        description:
            "We develop your solution, organize the details and test everything carefully.",
        icon: Code2,
        label: "DEVELOPMENT",
    },
    {
        number: "04",
        title: "Deliver",
        description:
            "We deliver the completed solution and help you understand how to use it.",
        icon: CheckCircle2,
        label: "DELIVERY",
    },
];

export default function WorkingProcess() {
    return (
        <section
            className="working-process-section"
            aria-labelledby="working-process-heading"
        >
            <div className="working-process-container">
                <div className="working-process-heading">
                    <div>
                        <span className="working-process-eyebrow">
                            HOW WE WORK
                        </span>

                        <h2 id="working-process-heading">
                            A clear process.
                            <br />
                            <span>From idea to delivery.</span>
                        </h2>
                    </div>

                    <p>
                        Every project follows a thoughtful process to ensure
                        clarity, quality and solutions that meet your business
                        needs.
                    </p>
                </div>

                <div className="working-process-grid">
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <motion.article
                                className="working-process-card"
                                key={step.number}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.1,
                                }}
                            >
                                <div className="working-process-top">
                                    <span>{step.number}</span>

                                    <div
                                        className="working-process-icon"
                                        aria-hidden="true"
                                    >
                                        <Icon size={22} strokeWidth={1.75} />
                                    </div>
                                </div>

                                <span className="working-process-label">
                                    {step.label}
                                </span>

                                <h3>{step.title}</h3>

                                <p>{step.description}</p>

                                <div className="working-process-bottom">
                                    <span>STEP {step.number}</span>
                                    <ArrowUpRight
                                        size={17}
                                        aria-hidden="true"
                                    />
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}