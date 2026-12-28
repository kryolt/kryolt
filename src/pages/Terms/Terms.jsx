import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
    FileText,
    Scale,
    ShieldCheck,
    Mail,
    ArrowUpRight,
    Check,
} from "lucide-react";

import "./Terms.css";

const sections = [
    {
        id: "acceptance",
        title: "1. Acceptance of Terms",
        paragraphs: [
            "By accessing or using the KRYOLT website, you agree to these Terms & Conditions. If you do not agree with any part of these terms, please discontinue using the website.",
            "These terms apply to visitors, prospective clients, clients, and anyone interacting with our website.",
        ],
    },
    {
        id: "about",
        title: "2. About KRYOLT",
        paragraphs: [
            "KRYOLT is a technology and digital solutions service provider offering services such as data analytics, business intelligence, reporting, automation, web development, and custom digital solutions.",
            "The availability and scope of services may change over time. Specific project deliverables, timelines, and commercial terms will be agreed separately with the client.",
        ],
    },
    {
        id: "services",
        title: "3. Services and Project Agreements",
        paragraphs: [
            "Information displayed on this website is provided for general informational purposes. Sending an enquiry or requesting a quotation does not automatically create a client relationship or guarantee that a project will be accepted.",
            "Before starting a project, both parties should agree on the scope of work, deliverables, fees, payment schedule, timelines, and any other relevant conditions in writing.",
            "Any separate proposal, quotation, or service agreement agreed between KRYOLT and a client will govern the specific project. If there is a conflict, the specific written agreement will take precedence for that project.",
        ],
    },
    {
        id: "responsibilities",
        title: "4. User Responsibilities",
        paragraphs: [
            "When using our website or services, you agree to:",
        ],
        bullets: [
            "Provide accurate and lawful information.",
            "Avoid submitting misleading, harmful, or unauthorised content.",
            "Ensure that you have the necessary rights and permissions to share files or data with us.",
            "Not attempt to disrupt, damage, or gain unauthorised access to our website or systems.",
            "Use our website and services only for lawful purposes.",
        ],
    },
    {
        id: "payments",
        title: "5. Pricing and Payments",
        paragraphs: [
            "Service pricing, payment milestones, taxes, and payment methods will be communicated through an applicable quotation or project agreement.",
            "Unless otherwise agreed in writing, work will begin only after the relevant project terms and any required advance payment have been confirmed.",
            "Any applicable cancellation, refund, or rescheduling conditions will be specified in the relevant project agreement or quotation.",
        ],
    },
    {
        id: "intellectual",
        title: "6. Intellectual Property",
        paragraphs: [
            "The KRYOLT website, including its original branding, design, text, graphics, and other materials, is protected by applicable intellectual property laws.",
            "You may not copy, reproduce, distribute, modify, or commercially exploit website content without prior written permission, except where permitted by law.",
            "Ownership and usage rights for client-specific deliverables, source files, reports, code, and other project materials will be defined in the applicable project agreement.",
        ],
    },
    {
        id: "confidentiality",
        title: "7. Confidentiality and Client Data",
        paragraphs: [
            "We recognise that project work may involve confidential business information, documents, and datasets. Both parties should take reasonable steps to protect confidential information shared during a project.",
            "Any specific confidentiality obligations, data handling requirements, or restrictions should be documented in the relevant project agreement or a separate confidentiality agreement.",
            "Please do not submit sensitive personal information or confidential materials through general website forms unless the submission channel has been specifically approved for that purpose.",
        ],
    },
    {
        id: "third-party",
        title: "8. Third-Party Services and Links",
        paragraphs: [
            "Our website may include links to third-party websites, tools, or services. These are provided for convenience or reference only.",
            "KRYOLT does not control and is not responsible for the content, availability, terms, or privacy practices of third-party websites and services.",
        ],
    },
    {
        id: "availability",
        title: "9. Website Availability",
        paragraphs: [
            "We aim to keep our website accessible and functioning properly. However, we do not guarantee uninterrupted, error-free, or continuous availability.",
            "We may update, modify, suspend, or discontinue any part of the website without prior notice where reasonably necessary.",
        ],
    },
    {
        id: "disclaimer",
        title: "10. Disclaimer and Limitation of Liability",
        paragraphs: [
            "Website content is provided on an 'as available' basis for general information. We make reasonable efforts to keep information accurate, but we do not guarantee that all content is complete, current, or free from errors.",
            "To the extent permitted by applicable law, KRYOLT will not be liable for indirect, incidental, or consequential losses arising from the use of this website.",
            "Nothing in these terms excludes or limits liability where such exclusion or limitation is not permitted under applicable law.",
        ],
    },
    {
        id: "termination",
        title: "11. Suspension and Termination",
        paragraphs: [
            "We may restrict or suspend access to the website where we reasonably believe that it is being used unlawfully, in a harmful manner, or in violation of these terms.",
            "Ending access to the website does not automatically cancel or replace any separate obligations under an existing project agreement.",
        ],
    },
    {
        id: "law",
        title: "12. Governing Law",
        paragraphs: [
            "These terms are intended to be interpreted in accordance with applicable laws of India, subject to any mandatory legal requirements that apply.",
            "Any disputes should first be addressed through good-faith communication. Applicable legal procedures will apply if a resolution cannot be reached.",
        ],
    },
    {
        id: "changes",
        title: "13. Changes to These Terms",
        paragraphs: [
            "We may revise these Terms & Conditions from time to time. Updated terms will be published on this page with a revised last-updated date.",
            "Your continued use of the website after updated terms are published indicates your acceptance of the revised terms, to the extent permitted by applicable law.",
        ],
    },
];

const pageLinks = [
    ["acceptance", "Acceptance of Terms"],
    ["about", "About KRYOLT"],
    ["services", "Services & Projects"],
    ["responsibilities", "User Responsibilities"],
    ["payments", "Pricing & Payments"],
    ["intellectual", "Intellectual Property"],
    ["confidentiality", "Confidentiality"],
    ["third-party", "Third-Party Services"],
    ["availability", "Website Availability"],
    ["disclaimer", "Disclaimer"],
    ["termination", "Termination"],
    ["law", "Governing Law"],
    ["changes", "Changes to Terms"],
];

const heroHighlights = [
    "Written scope & milestones before work begins",
    "Clear ownership terms for client deliverables",
    "Direct support for legal & policy questions",
];

export default function Terms() {
    const [activeId, setActiveId] = useState("acceptance");

    useEffect(() => {
        const targets = [...pageLinks.map(([id]) => id), "contact"]
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        if (!targets.length || typeof IntersectionObserver === "undefined") {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            a.boundingClientRect.top - b.boundingClientRect.top
                    );

                if (visible[0]?.target?.id) {
                    setActiveId(visible[0].target.id);
                }
            },
            { rootMargin: "-18% 0px -65% 0px" }
        );

        targets.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <main className="terms-page" aria-labelledby="terms-hero-heading">
                <section className="terms-hero">
                    <div className="terms-container terms-hero-grid">
                        <motion.div
                            className="terms-hero-content"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.58,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <span className="terms-eyebrow">
                                <Scale size={14} aria-hidden="true" />
                                <span>LEGAL INFORMATION</span>
                            </span>

                            <h1 id="terms-hero-heading">
                                Clear terms.
                                <br />
                                <span>Better partnerships.</span>
                            </h1>

                            <p>
                                These terms explain the guidelines for using
                                the KRYOLT website and working with our
                                technology and digital solutions services.
                            </p>

                            <div className="terms-hero-meta">
                                <span className="terms-updated">
                                    Last updated: December 26, 2026
                                </span>
                                <a
                                    href="#acceptance"
                                    className="terms-hero-cta"
                                >
                                    <span>Read terms</span>
                                    <ArrowUpRight
                                        size={15}
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </motion.div>

                        <motion.div
                            className="terms-hero-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.62,
                                delay: 0.1,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <div className="terms-card-top">
                                <div
                                    className="terms-card-icon"
                                    aria-hidden="true"
                                >
                                    <FileText size={22} />
                                </div>
                                <span className="terms-card-badge">
                                    13 SECTIONS
                                </span>
                            </div>

                            <h3>Transparency matters.</h3>

                            <p>
                                Clear expectations help build better working
                                relationships. Review these terms before using
                                our website or services.
                            </p>

                            <ul className="terms-card-list">
                                {heroHighlights.map((item) => (
                                    <li key={item}>
                                        <Check size={14} aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </section>

                <section className="terms-main">
                    <div className="terms-container terms-layout">
                        <aside className="terms-sidebar" aria-label="Sections">
                            <div className="terms-sidebar-inner">
                                <span className="terms-sidebar-label">
                                    ON THIS PAGE
                                </span>

                                <nav>
                                    {pageLinks.map(([id, label]) => (
                                        <a
                                            href={`#${id}`}
                                            key={id}
                                            className={
                                                activeId === id ? "is-active" : ""
                                            }
                                            aria-current={
                                                activeId === id
                                                    ? "location"
                                                    : undefined
                                            }
                                        >
                                            {label}
                                        </a>
                                    ))}
                                    <a
                                        href="#contact"
                                        className={
                                            activeId === "contact"
                                                ? "is-active"
                                                : ""
                                        }
                                        aria-current={
                                            activeId === "contact"
                                                ? "location"
                                                : undefined
                                        }
                                    >
                                        Contact Us
                                    </a>
                                </nav>

                                <div className="terms-sidebar-help">
                                    <ShieldCheck
                                        size={19}
                                        aria-hidden="true"
                                    />
                                    <strong>Need clarification?</strong>

                                    <p>
                                        Contact us if you have questions about
                                        these terms.
                                    </p>

                                    <a href="mailto:hello@kryolt.com">
                                        <span>Contact KRYOLT</span>
                                        <ArrowUpRight
                                            size={14}
                                            aria-hidden="true"
                                        />
                                    </a>
                                </div>
                            </div>
                        </aside>

                        <article className="terms-content">
                            <div className="terms-introduction">
                                <span className="terms-section-tag">
                                    INTRODUCTION
                                </span>

                                <h2>Terms &amp; Conditions</h2>

                                <p>
                                    Welcome to KRYOLT. These Terms &amp;
                                    Conditions govern your access to and use
                                    of our website and the information presented
                                    through it.
                                </p>

                                <p>
                                    Please read these terms carefully. Separate
                                    written agreements may apply when you
                                    engage KRYOLT for a project or service.
                                </p>
                            </div>

                            <div className="terms-info-note">
                                <FileText size={20} aria-hidden="true" />
                                <p>
                                    <strong>Before starting a project:</strong>{" "}
                                    Always review and confirm the scope,
                                    pricing, deliverables, timelines, and
                                    payment terms in writing.
                                </p>
                            </div>

                            {sections.map((section) => (
                                <section
                                    className="terms-section"
                                    id={section.id}
                                    key={section.id}
                                >
                                    <h2>{section.title}</h2>

                                    {section.paragraphs.map(
                                        (paragraph, index) => (
                                            <p key={index}>{paragraph}</p>
                                        )
                                    )}

                                    {section.bullets && (
                                        <ul>
                                            {section.bullets.map(
                                                (bullet, index) => (
                                                    <li key={index}>{bullet}</li>
                                                )
                                            )}
                                        </ul>
                                    )}
                                </section>
                            ))}

                            <section
                                className="terms-section terms-contact"
                                id="contact"
                            >
                                <div
                                    className="terms-contact-icon"
                                    aria-hidden="true"
                                >
                                    <Mail size={22} />
                                </div>

                                <span className="terms-section-tag">
                                    GET IN TOUCH
                                </span>

                                <h2>Have questions about these terms?</h2>

                                <p>
                                    If you need clarification about these Terms
                                    &amp; Conditions, feel free to contact our
                                    team.
                                </p>

                                <a href="mailto:hello@kryolt.com">
                                    <span>hello@kryolt.com</span>
                                    <ArrowUpRight
                                        size={16}
                                        aria-hidden="true"
                                    />
                                </a>
                            </section>

                            <div className="terms-bottom-note">
                                <span>KRYOLT</span>
                                <p>
                                    Building trust through clarity,
                                    transparency, and responsible work.
                                </p>
                            </div>
                        </article>
                    </div>
                </section>
            </main>
        </MotionConfig>
    );
}