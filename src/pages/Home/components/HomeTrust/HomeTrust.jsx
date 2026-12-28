import { motion } from "framer-motion";
import {
    MessageCircle,
    ClipboardCheck,
    Lightbulb,
    ArrowUpRight,
} from "lucide-react";

import "./HomeTrust.css";

const trustPoints = [
    {
        number: "01",
        icon: MessageCircle,
        title: "Direct Communication",
        description:
            "Discuss your requirements directly with the person handling your project. No unnecessary layers or confusion.",
        label: "CLEAR COMMUNICATION",
    },
    {
        number: "02",
        icon: ClipboardCheck,
        title: "Clear Project Scope",
        description:
            "Understand the project requirements, deliverables and approach before the work begins.",
        label: "TRANSPARENT PROCESS",
    },
    {
        number: "03",
        icon: Lightbulb,
        title: "Practical Solutions",
        description:
            "Every solution is planned around your actual business needs, with a focus on usability and clarity.",
        label: "PURPOSEFUL WORK",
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

export default function HomeTrust() {
    return (
        <section
            className="home-trust"
            aria-labelledby="home-trust-heading"
        >
            <div className="home-trust-container">
                <div className="home-trust-heading">
                    <motion.div
                        className="home-trust-heading-content"
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="home-trust-eyebrow">
                            WHY WORK WITH KRYOLT
                        </span>

                        <h2 id="home-trust-heading">
                            Good work starts
                            <br />
                            <span>with clear thinking.</span>
                        </h2>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        We believe in keeping things simple, transparent and
                        focused on what actually matters to your business.
                    </motion.p>
                </div>

                <motion.div
                    className="home-trust-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                >
                    {trustPoints.map((point) => {
                        const Icon = point.icon;

                        return (
                            <motion.article
                                className="home-trust-card"
                                key={point.number}
                                variants={cardVariants}
                            >
                                <div className="home-trust-card-top">
                                    <div
                                        className="home-trust-icon"
                                        aria-hidden="true"
                                    >
                                        <Icon size={21} strokeWidth={1.8} />
                                    </div>

                                    <span className="home-trust-number">
                                        {point.number}
                                    </span>
                                </div>

                                <div className="home-trust-card-content">
                                    <h3>{point.title}</h3>
                                    <p>{point.description}</p>
                                </div>

                                <div className="home-trust-card-bottom">
                                    <span>{point.label}</span>

                                    <ArrowUpRight
                                        size={16}
                                        aria-hidden="true"
                                    />
                                </div>
                            </motion.article>
                        );
                    })}
                </motion.div>

                <div className="home-trust-footer">
                    <span>BUILT AROUND YOUR BUSINESS NEEDS</span>
                    <span>KRYOLT</span>
                </div>
            </div>
        </section>
    );
}