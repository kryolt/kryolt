import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

import "./ServicesFAQ.css";

const faqs = [
    {
        question: "What services does KRYOLT provide?",
        answer:
            "KRYOLT provides data analytics, business intelligence, Excel and MIS reporting, data cleaning, data management and workflow automation solutions.",
    },
    {
        question: "Which businesses can work with KRYOLT?",
        answer:
            "We work with startups, small businesses, growing companies and professionals who want to organize their data, improve reporting and simplify business operations.",
    },
    {
        question: "How does the project process work?",
        answer:
            "We begin by understanding your requirements, then plan the solution, develop and test it, and finally deliver the completed work.",
    },
    {
        question: "Can I request a customized solution?",
        answer:
            "Yes. Every business has different requirements. You can discuss your specific needs with us, and we will explore a suitable solution based on your goals.",
    },
    {
        question: "How can I get started with KRYOLT?",
        answer:
            "Simply visit our Contact page and share your project requirements. We will review your enquiry and get in touch to discuss the next steps.",
    },
];

export default function ServicesFAQ() {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <section
            className="services-faq-section"
            aria-labelledby="services-faq-heading"
        >
            <div className="services-faq-container">
                <div className="services-faq-heading">
                    <span className="services-faq-eyebrow">
                        COMMON QUESTIONS
                    </span>

                    <h2 id="services-faq-heading">
                        Questions?
                        <br />
                        <span>We&apos;ve got answers.</span>
                    </h2>

                    <p>
                        Find answers to common questions about our services,
                        project process and how to get started with KRYOLT.
                    </p>
                </div>

                <div className="services-faq-list">
                    {faqs.map((faq, index) => {
                        const isOpen = activeIndex === index;
                        const panelId = `services-faq-panel-${index}`;

                        return (
                            <div
                                className={`services-faq-item ${isOpen ? "active" : ""
                                    }`}
                                key={faq.question}
                            >
                                <button
                                    type="button"
                                    className="services-faq-question"
                                    onClick={() =>
                                        setActiveIndex(isOpen ? null : index)
                                    }
                                    aria-expanded={isOpen}
                                    aria-controls={panelId}
                                >
                                    <span className="services-faq-number">
                                        0{index + 1}
                                    </span>

                                    <span className="services-faq-question-text">
                                        {faq.question}
                                    </span>

                                    <span
                                        className="services-faq-toggle"
                                        aria-hidden="true"
                                    >
                                        <Plus
                                            size={18}
                                            className={isOpen ? "rotated" : ""}
                                        />
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            id={panelId}
                                            className="services-faq-answer-wrapper"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{
                                                height: "auto",
                                                opacity: 1,
                                            }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{
                                                duration: 0.26,
                                                ease: "easeOut",
                                            }}
                                        >
                                            <p className="services-faq-answer">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}