import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
    ShieldCheck,
    LockKeyhole,
    Database,
    Mail,
    ArrowUpRight,
    Check,
} from "lucide-react";

import "./PrivacyPolicy.css";

const sections = [
    {
        id: "information",
        title: "1. Information We Collect",
        content: [
            {
                heading: "Information you provide",
                text: "When you contact KRYOLT, request a quote, or enquire about our services, you may provide information such as your name, email address, phone number, company name, project details, and any message you choose to send.",
            },
            {
                heading: "Project information",
                text: "If you work with us, we may receive files, documents, datasets, business information, and other materials that you voluntarily share for the purpose of delivering the requested service.",
            },
            {
                heading: "Technical information",
                text: "Depending on our website hosting and infrastructure settings, limited technical information such as browser type, device information, IP address, and server logs may be recorded automatically.",
            },
        ],
    },
    {
        id: "usage",
        title: "2. How We Use Your Information",
        content: [
            {
                text: "We may use the information you provide to:",
            },
        ],
        bullets: [
            "Respond to enquiries and messages.",
            "Understand your requirements and prepare project proposals or quotations.",
            "Provide and manage requested services.",
            "Communicate about ongoing projects.",
            "Review job or collaboration applications, where applicable.",
            "Maintain website security and improve website functionality.",
            "Meet applicable legal and regulatory obligations.",
        ],
    },
    {
        id: "sharing",
        title: "3. Information Sharing",
        content: [
            {
                text: "KRYOLT does not sell your personal information. We may share limited information only when reasonably necessary:",
            },
        ],
        bullets: [
            "With service providers supporting website hosting, email, file storage, or form processing.",
            "With professional advisers when required for legitimate business purposes.",
            "With legal or regulatory authorities when required by applicable law.",
            "With your permission or at your direction.",
        ],
    },
    {
        id: "retention",
        title: "4. Data Retention",
        content: [
            {
                text: "We retain personal information only for as long as reasonably necessary to fulfil the purpose for which it was collected, manage business relationships, meet legal obligations, and resolve disputes. Retention periods may vary depending on the type of information and applicable requirements.",
            },
        ],
    },
    {
        id: "security",
        title: "5. Data Security",
        content: [
            {
                text: "We take reasonable measures to protect information shared with us against unauthorised access, misuse, alteration, or disclosure. However, no website, online service, or electronic transmission can be guaranteed to be completely secure.",
            },
        ],
    },
    {
        id: "cookies",
        title: "6. Cookies and Website Technologies",
        content: [
            {
                text: "Our website may use essential cookies or similar technologies to support functionality, security, and performance. Analytics or other optional technologies may be used if they are enabled on the website. You can manage cookies through your browser settings.",
            },
            {
                text: "For more information, please refer to our Cookie Policy.",
            },
        ],
    },
    {
        id: "rights",
        title: "7. Your Privacy Choices",
        content: [
            {
                text: "Depending on applicable law, you may request access to, correction of, or deletion of personal information you have shared with us. You may also withdraw consent where processing is based on consent, subject to applicable legal requirements.",
            },
            {
                text: "To make a privacy-related request, contact us using the email address provided below.",
            },
        ],
    },
    {
        id: "children",
        title: "8. Children's Privacy",
        content: [
            {
                text: "Our website and services are intended for businesses and general audiences, not specifically for children under the age of 18. We do not knowingly seek to collect personal information from children.",
            },
        ],
    },
    {
        id: "third-party",
        title: "9. Third-Party Websites",
        content: [
            {
                text: "Our website may contain links to external websites or services. These websites operate under their own privacy policies, and KRYOLT is not responsible for their content or privacy practices. We encourage you to review their policies before sharing information.",
            },
        ],
    },
    {
        id: "changes",
        title: "10. Changes to This Policy",
        content: [
            {
                text: "We may update this Privacy Policy from time to time to reflect changes in our website, services, or business practices. Any updates will be published on this page with a revised last-updated date.",
            },
        ],
    },
];

const pageLinks = [
    ["information", "Information We Collect"],
    ["usage", "How We Use Information"],
    ["sharing", "Information Sharing"],
    ["retention", "Data Retention"],
    ["security", "Data Security"],
    ["cookies", "Cookies"],
    ["rights", "Your Privacy Choices"],
    ["children", "Children's Privacy"],
    ["third-party", "Third-Party Websites"],
    ["changes", "Policy Updates"],
];

const heroHighlights = [
    "No selling or brokering of personal data",
    "Used only for enquiries, delivery & security",
    "Access, correction, or deletion requests supported",
];

export default function PrivacyPolicy() {
    const [activeId, setActiveId] = useState("information");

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
            <main
                className="privacy-page"
                aria-labelledby="privacy-hero-heading"
            >
                <section className="privacy-hero">
                    <div className="privacy-container privacy-hero-grid">
                        <motion.div
                            className="privacy-hero-content"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.58,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <span className="privacy-eyebrow">
                                <ShieldCheck size={14} aria-hidden="true" />
                                <span>LEGAL &amp; PRIVACY</span>
                            </span>

                            <h1 id="privacy-hero-heading">
                                Your privacy.
                                <br />
                                <span>Our responsibility.</span>
                            </h1>

                            <p>
                                We believe trust starts with transparency. Learn
                                how KRYOLT handles information when you visit
                                our website or connect with us.
                            </p>

                            <div className="privacy-hero-meta">
                                <span className="privacy-updated">
                                    Last updated: December 26, 2026
                                </span>
                                <a
                                    href="#information"
                                    className="privacy-hero-cta"
                                >
                                    <span>Read policy</span>
                                    <ArrowUpRight
                                        size={15}
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </motion.div>

                        <motion.div
                            className="privacy-hero-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.62,
                                delay: 0.1,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <div className="privacy-card-top">
                                <div
                                    className="privacy-card-icon"
                                    aria-hidden="true"
                                >
                                    <LockKeyhole size={22} />
                                </div>
                                <span className="privacy-card-badge">
                                    10 SECTIONS
                                </span>
                            </div>

                            <h3>Your information matters.</h3>

                            <p>
                                We aim to handle the information you share
                                responsibly and only for legitimate purposes.
                            </p>

                            <ul className="privacy-card-list">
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

                <section className="privacy-main">
                    <div className="privacy-container privacy-layout">
                        <aside
                            className="privacy-sidebar"
                            aria-label="Sections"
                        >
                            <div className="privacy-sidebar-inner">
                                <span className="privacy-sidebar-label">
                                    ON THIS PAGE
                                </span>

                                <nav>
                                    {pageLinks.map(([id, label]) => (
                                        <a
                                            key={id}
                                            href={`#${id}`}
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

                                <div className="privacy-sidebar-help">
                                    <Mail size={19} aria-hidden="true" />
                                    <strong>Have a question?</strong>
                                    <p>
                                        Contact our team for privacy-related
                                        questions or requests.
                                    </p>
                                    <a href="mailto:hello@kryolt.com">
                                        <span>Get in touch</span>
                                        <ArrowUpRight
                                            size={14}
                                            aria-hidden="true"
                                        />
                                    </a>
                                </div>
                            </div>
                        </aside>

                        <article className="privacy-content">
                            <div className="privacy-introduction">
                                <span className="privacy-section-tag">
                                    INTRODUCTION
                                </span>
                                <h2>Privacy Policy</h2>
                                <p>
                                    This Privacy Policy explains how KRYOLT
                                    (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
                                    &ldquo;us&rdquo;) may collect, use, store,
                                    and share information when you visit our
                                    website or contact us about our technology
                                    and digital services.
                                </p>
                                <p>
                                    By using our website, you acknowledge this
                                    policy. Where consent is required by
                                    applicable law, we will seek it separately.
                                </p>
                            </div>

                            <div className="privacy-info-note">
                                <Database size={20} aria-hidden="true" />
                                <p>
                                    <strong>A simple commitment:</strong> We do
                                    not sell your personal information. We use
                                    information for communication, service
                                    delivery, security, and other purposes
                                    explained in this policy.
                                </p>
                            </div>

                            {sections.map((section) => (
                                <section
                                    className="privacy-section"
                                    id={section.id}
                                    key={section.id}
                                >
                                    <h2>{section.title}</h2>

                                    {section.content?.map((item, index) => (
                                        <div
                                            className="privacy-subsection"
                                            key={index}
                                        >
                                            {item.heading && (
                                                <h3>{item.heading}</h3>
                                            )}
                                            <p>{item.text}</p>
                                        </div>
                                    ))}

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
                                className="privacy-section privacy-contact"
                                id="contact"
                            >
                                <div
                                    className="privacy-contact-icon"
                                    aria-hidden="true"
                                >
                                    <Mail size={22} />
                                </div>

                                <span className="privacy-section-tag">
                                    WE&apos;RE HERE TO HELP
                                </span>

                                <h2>Questions about your privacy?</h2>

                                <p>
                                    If you have questions, concerns, or
                                    requests regarding this Privacy Policy or
                                    your personal information, contact us.
                                </p>

                                <a href="mailto:hello@kryolt.com">
                                    <span>hello@kryolt.com</span>
                                    <ArrowUpRight
                                        size={16}
                                        aria-hidden="true"
                                    />
                                </a>
                            </section>

                            <div className="privacy-bottom-note">
                                <span>KRYOLT</span>
                                <p>
                                    Clear communication. Responsible handling.
                                    Better digital experiences.
                                </p>
                            </div>
                        </article>
                    </div>
                </section>
            </main>
        </MotionConfig>
    );
}